import { TransactionType } from '@prisma/client';

/**
 * Categories seeded for every new user at signup. Moved verbatim out of
 * AuthService.signup so the seed data can be reviewed and reused without
 * touching the user-creation call. Order, names, icons and types are
 * unchanged.
 */
export const defaultCategories: {
  name: string;
  icon: string;
  type: TransactionType;
}[] = [
  // Income
  { name: 'Salário', icon: 'salary', type: TransactionType.INCOME },
  { name: 'Freelance', icon: 'freelance', type: TransactionType.INCOME },
  { name: 'Outro', icon: 'other', type: TransactionType.INCOME },

  // Expense
  { name: 'Casa', icon: 'home', type: TransactionType.EXPENSE },
  { name: 'Alimentação', icon: 'food', type: TransactionType.EXPENSE },
  { name: 'Educação', icon: 'education', type: TransactionType.EXPENSE },
  { name: 'Lazer', icon: 'fun', type: TransactionType.EXPENSE },
  { name: 'Mercado', icon: 'grocery', type: TransactionType.EXPENSE },
  { name: 'Roupas', icon: 'clothes', type: TransactionType.EXPENSE },
  { name: 'Transporte', icon: 'transport', type: TransactionType.EXPENSE },
  { name: 'Viagem', icon: 'travel', type: TransactionType.EXPENSE },
  { name: 'Outro', icon: 'other', type: TransactionType.EXPENSE },
];
