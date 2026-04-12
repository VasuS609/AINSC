//bussiness logic, add caching, filter by tags, randomizing order
//never touches req rs, pure fn take and return data

import { questionRepo } from "./questions.repo.js";
import type { CreateQuestionInput } from "./questions.schema.js";

export const questionService = {
  async getAll(){
    return questionRepo.findAll();
  },

  async getById(id:string){
    const question = await questionRepo.findById(id);
    if(!question){
      throw new Error(`Question ${id} not found`);
    }
    return question;
  },

  async create(input: CreateQuestionInput){
    return questionRepo.create(input);
  }
}