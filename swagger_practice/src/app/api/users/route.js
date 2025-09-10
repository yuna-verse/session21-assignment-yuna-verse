import { NextResponse } from "next/server";

/**
 * @openapi
 * /api/users:
 *   get:
 *     summary: 모든 사용자 목록 조회
 *     description: Fake REST API에서 모든 사용자(Users) 목록을 가져옵니다.
 *     tags:
 *       - Users
 *     responses:
 *       '200':
 *         description: 성공적으로 사용자 목록을 반환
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
 *                   userName:
 *                     type: string
 *                     example: "User1"
 *                   password:
 *                     type: string
 *                     example: "Password1"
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
 *     summary: 새 사용자 생성
 *     description: 새로운 사용자를 생성합니다.
 *     tags:
 *       - Users
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userName
 *               - password
 *             properties:
 *               id:
 *                 type: integer
 *                 example: 1
 *               userName:
 *                 type: string
 *                 example: "새사용자"
 *               password:
 *                 type: string
 *                 example: "새비밀번호"
 *     responses:
 *       '200':
 *         description: 성공적으로 사용자가 생성됨
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 1
 *                 userName:
 *                   type: string
 *                   example: "새사용자"
 *                 password:
 *                   type: string
 *                   example: "새비밀번호"
 *       '502':
 *         description: 업스트림 서버 연결 실패
 */

const BASE_URL =
    process.env.UPSTREAM_USERS ||
    "https://fakerestapi.azurewebsites.net/api/v1/Users";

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
