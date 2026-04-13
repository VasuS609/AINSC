import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
const quizData = [
    {
        text: "question",
        Option: [
            { text: "string" },
            { text: "string" },
            { text: "string" },
            { text: "string" }
        ]
    }
];
async function importQuiz() {
    for (const item of quizData) {
        const question = await prisma.question.create({
            data: {
                text: item.text,
                options: {
                    create: item.Option
                }
            }
        });
        console.log(`Imported Question: ${question.id}`);
    }
}
//# sourceMappingURL=index.js.map