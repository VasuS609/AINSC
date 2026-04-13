//bussiness logic, add caching, filter by tags, randomizing order
//never touches req rs, pure fn take and return data
import { questionRepo } from "./questions.repo.js";
export const questionService = {
    async getAll(filters = {}) {
        return questionRepo.findAll(filters);
    },
    async getById(id) {
        const question = await questionRepo.findById(id);
        if (!question) {
            throw new Error(`Question ${id} not found`);
        }
        return question;
    },
    async create(input) {
        return questionRepo.create(input);
    }
};
//# sourceMappingURL=questions.service.js.map