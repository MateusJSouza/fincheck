import { Injectable } from '@nestjs/common';
import { BankAccountsRepository } from 'src/shared/database/repositories/bank-accounts.repositories';
import { validateOwnership } from 'src/shared/ownership/validate-ownership';

@Injectable()
export class ValidateBankAccountOwnershipService {
  constructor(private readonly bankAccountsRepo: BankAccountsRepository) {}

  async validate(userId: string, bankAccountId: string) {
    await validateOwnership(
      this.bankAccountsRepo,
      userId,
      bankAccountId,
      'Bank account not found.',
    );
  }
}
