import { NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

async function getUserId(request: Request): Promise<number | null> {
  const authHeader = request.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) return null;
  const payload = await verifyToken(authHeader.slice(7));
  return payload?.userId ?? null;
}

export async function GET(request: Request) {
  try {
    const userId = await getUserId(request);
    if (!userId) {
      return NextResponse.json(
        { success: false, error: "未登录" },
        { status: 401 }
      );
    }

    const watchlists = await prisma.watchlist.findMany({
      where: { userId },
      include: {
        stocks: {
          include: { stock: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      success: true,
      data: { watchlists },
    });
  } catch (e) {
    return NextResponse.json(
      { success: false, error: "服务器内部错误" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const userId = await getUserId(request);
    if (!userId) {
      return NextResponse.json(
        { success: false, error: "未登录" },
        { status: 401 }
      );
    }

    const { stockCode, stockName, watchlistName } = await request.json();
    if (!stockCode || !stockName) {
      return NextResponse.json(
        { success: false, error: "股票代码和名称不能为空" },
        { status: 400 }
      );
    }

    let stock = await prisma.stock.findUnique({ where: { code: stockCode } });
    if (!stock) {
      stock = await prisma.stock.create({
        data: { code: stockCode, name: stockName, exchange: "SZ" },
      });
    }

    let watchlist = await prisma.watchlist.findFirst({
      where: { userId, name: watchlistName || "默认" },
    });
    if (!watchlist) {
      watchlist = await prisma.watchlist.create({
        data: { name: watchlistName || "默认", userId },
      });
    }

    await prisma.watchlistStock.upsert({
      where: {
        watchlistId_stockId: {
          watchlistId: watchlist.id,
          stockId: stock.id,
        },
      },
      create: { watchlistId: watchlist.id, stockId: stock.id },
      update: {},
    });

    return NextResponse.json({
      success: true,
      data: { message: "添加成功" },
    });
  } catch (e) {
    return NextResponse.json(
      { success: false, error: "服务器内部错误" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const userId = await getUserId(request);
    if (!userId) {
      return NextResponse.json(
        { success: false, error: "未登录" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const code = searchParams.get("code");
    if (!code) {
      return NextResponse.json(
        { success: false, error: "请提供股票代码" },
        { status: 400 }
      );
    }

    const stock = await prisma.stock.findUnique({ where: { code } });
    if (!stock) {
      return NextResponse.json(
        { success: false, error: "股票不存在" },
        { status: 404 }
      );
    }

    const watchlist = await prisma.watchlist.findFirst({
      where: { userId },
    });
    if (!watchlist) {
      return NextResponse.json(
        { success: false, error: "自选股列表不存在" },
        { status: 404 }
      );
    }

    await prisma.watchlistStock.deleteMany({
      where: { watchlistId: watchlist.id, stockId: stock.id },
    });

    return NextResponse.json({
      success: true,
      data: { message: "删除成功" },
    });
  } catch (e) {
    return NextResponse.json(
      { success: false, error: "服务器内部错误" },
      { status: 500 }
    );
  }
}
