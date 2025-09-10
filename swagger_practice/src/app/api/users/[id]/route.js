import { NextResponse } from "next/server";

/**
 * @openapi
 * /api/users/{id}:
 *   get:
 *     summary: 특정 사용자 조회
 *     description: ID로 특정 사용자의 상세 정보를 조회합니다.
 *     tags:
 *       - Users
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: 사용자 ID
 *         example: 1
 *     responses:
 *       '200':
 *         description: 성공적으로 사용자 정보를 반환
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
 *                   example: "User1"
 *                 password:
 *                   type: string
 *                   example: "Password1"
 *       '400':
 *         description: 잘못된 ID 형식
 *       '404':
 *         description: 사용자를 찾을 수 없음
 *       '502':
 *         description: 업스트림 서버 연결 실패
 *   put:
 *     summary: 사용자 수정
 *     description: 특정 사용자의 정보를 수정합니다.
 *     tags:
 *       - Users
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: 사용자 ID
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id:
 *                 type: integer
 *                 example: 1
 *               userName:
 *                 type: string
 *                 example: "수정된사용자"
 *               password:
 *                 type: string
 *                 example: "수정된비밀번호"
 *     responses:
 *       '200':
 *         description: 성공적으로 사용자가 수정됨
 *       '400':
 *         description: 잘못된 요청 데이터
 *       '502':
 *         description: 업스트림 서버 연결 실패
 *   delete:
 *     summary: 사용자 삭제
 *     description: 특정 사용자를 삭제합니다.
 *     tags:
 *       - Users
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: 사용자 ID
 *         example: 1
 *     responses:
 *       '200':
 *         description: 성공적으로 사용자가 삭제됨
 *       '400':
 *         description: 잘못된 ID 형식
 *       '404':
 *         description: 사용자를 찾을 수 없음
 *       '502':
 *         description: 업스트림 서버 연결 실패
 */

const BASE_URL =
    process.env.UPSTREAM_USERS ||
    "https://fakerestapi.azurewebsites.net/api/v1/Users";

function getIdFromUrl(url) {
    try {
        const u = new URL(url);
        const parts = u.pathname.split("/");
        const id = parseInt(parts[parts.length - 1], 10);
        return Number.isNaN(id) ? NaN : id;
    } catch {
        return NaN;
    }
}

export async function GET(request) {
    try {
        const id = getIdFromUrl(request.url);
        if (Number.isNaN(id)) {
            return NextResponse.json({ error: "Invalid id" }, { status: 400 });
        }
        const res = await fetch(`${BASE_URL}/${id}`, { cache: "no-store" });
        const data = await res.json().catch(() => ({}));
        return NextResponse.json(data, { status: res.status });
    } catch (err) {
        return NextResponse.json(
            { error: "Upstream fetch failed" },
            { status: 502 }
        );
    }
}

export async function PUT(request) {
    try {
        const body = await request.json();
        const id = getIdFromUrl(request.url);
        if (Number.isNaN(id)) {
            return NextResponse.json({ error: "Invalid id" }, { status: 400 });
        }
        const upstream = await fetch(`${BASE_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });
        const data = await upstream.json().catch(() => ({}));
        return NextResponse.json(data, { status: upstream.status });
    } catch (err) {
        return NextResponse.json(
            { error: "Upstream put failed" },
            { status: 502 }
        );
    }
}

export async function DELETE(request) {
    try {
        const id = getIdFromUrl(request.url);
        if (Number.isNaN(id)) {
            return NextResponse.json({ error: "Invalid id" }, { status: 400 });
        }
        const upstream = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
        const data = await upstream.json().catch(() => ({}));
        return NextResponse.json(data, { status: upstream.status });
    } catch (err) {
        return NextResponse.json(
            { error: "Upstream delete failed" },
            { status: 502 }
        );
    }
}
