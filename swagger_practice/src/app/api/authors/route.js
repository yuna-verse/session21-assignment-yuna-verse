import { NextResponse } from "next/server";

/**
 * @openapi
 * /api/authors:
 *   get:
 *     summary: 모든 저자 목록 조회
 *     description: Fake REST API에서 모든 저자(Authors) 목록을 가져옵니다.
 *     tags:
 *       - Authors
 *     responses:
 *       '200':
 *         description: 성공적으로 저자 목록을 반환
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
 *                   idBook:
 *                     type: integer
 *                     example: 1
 *                   firstName:
 *                     type: string
 *                     example: "First"
 *                   lastName:
 *                     type: string
 *                     example: "Last"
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
 *     summary: 새 저자 생성
 *     description: 새로운 저자를 생성합니다.
 *     tags:
 *       - Authors
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - firstName
 *               - lastName
 *             properties:
 *               id:
 *                 type: integer
 *                 example: 1
 *               idBook:
 *                 type: integer
 *                 example: 1
 *               firstName:
 *                 type: string
 *                 example: "새"
 *               lastName:
 *                 type: string
 *                 example: "저자"
 *     responses:
 *       '200':
 *         description: 성공적으로 저자가 생성됨
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 1
 *                 idBook:
 *                   type: integer
 *                   example: 1
 *                 firstName:
 *                   type: string
 *                   example: "새"
 *                 lastName:
 *                   type: string
 *                   example: "저자"
 *       '502':
 *         description: 업스트림 서버 연결 실패
 */

const BASE_URL =
    process.env.UPSTREAM_AUTHORS ||
    "https://fakerestapi.azurewebsites.net/api/v1/Authors";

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
