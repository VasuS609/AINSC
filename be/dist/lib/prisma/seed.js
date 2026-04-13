// import { PrismaClient } from '@prisma/client'
// import * as fs from 'fs'
// import * as path from 'path'
export {};
// const prisma = new PrismaClient()
// // Helper to split array into chunks
// function chunkArray<T>(array: T[], size: number): T[][] {
//   const results = []
//   for (let i = 0; i < array.length; i += size) {
//     results.push(array.slice(i, i + size))
//   }
//   return results
// }
// async function main() {
//   console.log('🌱 Starting seed...')
//   // 1. Load your 500-5000 questions from a JSON file
//   // Format: [{ text, type, difficulty, category, options: [], explanation: "" }]
//   const rawData = fs.readFileSync(path.join(__dirname, 'questions.json'), 'utf-8')
//   const questionsData = JSON.parse(rawData)
//   console.log(`Found ${questionsData.length} questions to process.`)
//   // 2. Process in batches of 50 to avoid memory/timeouts
//   const BATCH_SIZE = 50
//   const batches = chunkArray(questionsData, BATCH_SIZE)
//   let processedCount = 0
//   for (const batch of batches) {
//     try {
//       // Use a transaction for each batch to ensure atomicity
//       await prisma.$transaction(async (tx) => {
//         for (const qData of batch) {
//           // Create Question + Options + Explanation in one go
//           await tx.question.create({
//             data: {
//               text: qData.text,
//               type: qData.type || 'MULTIPLE_CHOICE',
//               difficulty: qData.difficulty || 'MEDIUM',
//               category: qData.category || 'General',
//               points: qData.points || 1,
//               // Nested create for Options
//               options: {
//                 create: qData.options.map((opt: any, index: number) => ({
//                   text: opt.text,
//                   isCorrect: opt.isCorrect,
//                   order: index,
//                   emoji: opt.emoji || null
//                 }))
//               },
//               // Nested create for Explanation (if exists)
//               ...(qData.explanation && {
//                 explanation: {
//                   create: {
//                     text: qData.explanation
//                   }
//                 }
//               })
//             }
//           })
//         }
//       })
//       processedCount += batch.length
//       console.log(`✅ Processed ${processedCount} / ${questionsData.length} questions`)
//     } catch (error) {
//       console.error('❌ Error processing batch:', error)
//       throw error // Stop script if a batch fails
//     }
//   }
//   console.log('🎉 Seed completed successfully!')
// }
// main()
//   .catch((e) => {
//     console.error(e)
//     process.exit(1)
//   })
//   .finally(async () => {
//     await prisma.$disconnect()
//   })
//# sourceMappingURL=seed.js.map