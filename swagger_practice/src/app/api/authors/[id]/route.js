import { NextResponse } from "next/server";

/**
 * @openapi
 * /api/authors/{id}:
 *   get:
 *     summary: 특정 저자 조회
 *     description: ID로 특정 저자의 상세 정보를 조회합니다.
 *     tags:
 *       - Authors
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: 저자 ID
 *         example: 1
 *     responses:
 *       '200':
 *         description: 성공적으로 저자 정보를 반환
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
 *                   example: "First"
 *                 lastName:
 *                   type: string
 *                   example: "Last"
 *       '400':
 *         description: 잘못된 ID 형식
 *       '404':
 *         description: 저자를 찾을 수 없음
 *       '502':
 *         description: 업스트림 서버 연결 실패
 *   put:
 *     summary: 저자 수정
 *     description: 특정 저자의 정보를 수정합니다.
 *     tags:
 *       - Authors
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: 저자 ID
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
 *               idBook:
 *                 type: integer
 *                 example: 1
 *               firstName:
 *                 type: string
 *                 example: "수정된"
 *               lastName:
 *                 type: string
 *                 example: "저자"
 *     responses:
 *       '200':
 *         description: 성공적으로 저자가 수정됨
 *       '400':
 *         description: 잘못된 요청 데이터
 *       '502':
 *         description: 업스트림 서버 연결 실패
 *   delete:
 *     summary: 저자 삭제
 *     description: 특정 저자를 삭제합니다.
 *     tags:
 *       - Authors
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: 저자 ID
 *         example: 1
 *     responses:
 *       '200':
 *         description: 성공적으로 저자가 삭제됨
 *       '400':
 *         description: 잘못된 ID 형식
 *       '404':
 *         description: 저자를 찾을 수 없음
 *       '502':
 *         description: 업스트림 서버 연결 실패
 */

const BASE_URL =
    process.env.UPSTREAM_AUTHORS ||
    "https://fakerestapi.azurewebsites.net/api/v1/Authors";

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
