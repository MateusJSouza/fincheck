import { Injectable } from '@nestjs/common';
import { CategoriesRepository } from 'src/shared/database/repositories/categories.repositories';
import { validateOwnership } from 'src/shared/ownership/validate-ownership';

@Injectable()
export class ValidateCategoryOwnershipService {
  constructor(private readonly categoriesRepo: CategoriesRepository) {}

  async validate(userId: string, categoryId: string) {
    await validateOwnership(
      this.categoriesRepo,
      userId,
      categoryId,
      'Category not found.',
    );
  }
}
