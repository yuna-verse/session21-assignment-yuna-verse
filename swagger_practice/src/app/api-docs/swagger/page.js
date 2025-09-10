import swaggerJsdoc from "swagger-jsdoc";
import SwaggerUI from "./swagger-ui";

function getSwaggerSpec() {
    const options = {
        definition: {
            openapi: "3.0.0",
            info: {
                title: "Fake REST API",
                version: "1.0.0",
                description: "Fake REST API 구현",
            },
            servers: [
                {
                    url: "http://localhost:3000",
                    description: "개발 서버",
                },
            ],
        },
        apis: [
            "./src/app/api/activities/**/*.js",
            "./src/app/api/books/**/*.js",
            "./src/app/api/authors/**/*.js",
            "./src/app/api/users/**/*.js",
        ],
    };

    return swaggerJsdoc(options);
}

/**
 * API 문서 페이지의 메인 서버 컴포넌트입니다.
 */
export default async function ApiDocsPage() {
    const spec = getSwaggerSpec();
    return <SwaggerUI spec={spec} />;
}
