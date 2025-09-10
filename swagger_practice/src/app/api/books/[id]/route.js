import { NextResponse } from "next/server";

/**
 * @openapi
 * /api/books/{id}:
 *   get:
 *     summary: 특정 책 조회
 *     description: ID로 특정 책의 상세 정보를 조회합니다.
 *     tags:
 *       - Books
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: 책 ID
 *         example: 1
 *     responses:
 *       '200':
 *         description: 성공적으로 책 정보를 반환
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
 *                   example: "Book 1"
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
 *       '400':
 *         description: 잘못된 ID 형식
 *       '404':
 *         description: 책을 찾을 수 없음
 *       '502':
 *         description: 업스트림 서버 연결 실패
 *   put:
 *     summary: 책 수정
 *     description: 특정 책의 정보를 수정합니다.
 *     tags:
 *       - Books
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: 책 ID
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
 *               title:
 *                 type: string
 *                 example: "수정된 책"
 *               description:
 *                 type: string
 *                 example: "수정된 설명"
 *               pageCount:
 *                 type: integer
 *                 example: 250
 *               excerpt:
 *                 type: string
 *                 example: "수정된 발췌문"
 *               publishDate:
 *                 type: string
 *                 format: date-time
 *                 example: "2023-12-25T10:30:00.000Z"
 *     responses:
 *       '200':
 *         description: 성공적으로 책이 수정됨
 *       '400':
 *         description: 잘못된 요청 데이터
 *       '502':
 *         description: 업스트림 서버 연결 실패
 *   delete:
 *     summary: 책 삭제
 *     description: 특정 책을 삭제합니다.
 *     tags:
 *       - Books
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: 책 ID
 *         example: 1
 *     responses:
 *       '200':
 *         description: 성공적으로 책이 삭제됨
 *       '400':
 *         description: 잘못된 ID 형식
 *       '404':
 *         description: 책을 찾을 수 없음
 *       '502':
 *         description: 업스트림 서버 연결 실패
 */

const BASE_URL =
    process.env.UPSTREAM_BOOKS ||
    "https://fakerestapi.azurewebsites.net/api/v1/Books";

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
