import { NextResponse } from "next/server";

/**
 * @openapi
 * /api/books:
 *   get:
 *     summary: 모든 책 목록 조회
 *     description: Fake REST API에서 모든 책(Books) 목록을 가져옵니다.
 *     tags:
 *       - Books
 *     responses:
 *       '200':
 *         description: 성공적으로 책 목록을 반환
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 1
 *                   title:
 *                     type: string
 *                     example: "Book 1"
 *                   description:
 *                     type: string
 *                     example: "책 설명"
 *                   pageCount:
 *                     type: integer
 *                     example: 200
 *                   excerpt:
 *                     type: string
 *                     example: "책 발췌문"
 *                   publishDate:
 *                     type: string
 *                     format: date-time
 *                     example: "2023-12-25T10:30:00.000Z"
 *       '502':
 *         description: 업스트림 서버 연결 실패
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Upstream fetch failed"
 *   post:
 *     summary: 새 책 생성
 *     description: 새로운 책을 생성합니다.
 *     tags:
 *       - Books
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *             properties:
 *               id:
 *                 type: integer
 *                 example: 1
 *               title:
 *                 type: string
 *                 example: "새 책"
 *               description:
 *                 type: string
 *                 example: "책 설명"
 *               pageCount:
 *                 type: integer
 *                 example: 200
 *               excerpt:
 *                 type: string
 *                 example: "책 발췌문"
 *               publishDate:
 *                 type: string
 *                 format: date-time
 *                 example: "2023-12-25T10:30:00.000Z"
 *     responses:
 *       '200':
 *         description: 성공적으로 책이 생성됨
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 1
 *                 title:
 *                   type: string
 *                   example: "새 책"
 *                 description:
 *                   type: string
 *                   example: "책 설명"
 *                 pageCount:
 *                   type: integer
 *                   example: 200
 *                 excerpt:
 *                   type: string
 *                   example: "책 발췌문"
 *                 publishDate:
 *                   type: string
 *                   format: date-time
 *                   example: "2023-12-25T10:30:00.000Z"
 *       '502':
 *         description: 업스트림 서버 연결 실패
 */

const BASE_URL =
    process.env.UPSTREAM_BOOKS ||
    "https://fakerestapi.azurewebsites.net/api/v1/Books";

export async function GET() {
    try {
        const res = await fetch(BASE_URL, { cache: "no-store" });
        const data = await res.json();
        return NextResponse.json(data, { status: res.status });
    } catch (err) {
        return NextResponse.json(
            { error: "Upstream fetch failed" },
            { status: 502 }
        );
    }
}

export async function POST(request) {
    try {
        const body = await request.json();
        const upstream = await fetch(BASE_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });
        const data = await upstream.json().catch(() => ({}));
        return NextResponse.json(data, { status: upstream.status });
    } catch (err) {
        return NextResponse.json(
            { error: "Upstream post failed" },
            { status: 502 }
        );
    }
}
