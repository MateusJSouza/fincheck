import { Injectable } from '@nestjs/common';
import { TransactionsRepository } from 'src/shared/database/repositories/transactions.repository';
import { validateOwnership } from 'src/shared/ownership/validate-ownership';

@Injectable()
export class ValidateTransactionOwnershipService {
  constructor(private readonly transactionsRepo: TransactionsRepository) {}

  async validate(userId: string, transactionId: string) {
    await validateOwnership(
      this.transactionsRepo,
      userId,
      transactionId,
      'Transaction not found.',
    );
  }
}
