import { NotFoundException } from '@nestjs/common';

type OwnershipRepository = {
  findFirst: (args: {
    where: { id: string; userId: string };
  }) => Promise<unknown>;
};

/**
 * Shared ownership check used by the bank-account, category and
 * transaction validators. Throws a NotFoundException with the given
 * message when no record with the given id belongs to the user.
 */
export async function validateOwnership(
  repository: OwnershipRepository,
  userId: string,
  id: string,
  notFoundMessage: string,
): Promise<void> {
  const isOwner = await repository.findFirst({
    where: { id, userId },
  });

  if (!isOwner) {
    throw new NotFoundException(notFoundMessage);
  }
}
