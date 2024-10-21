/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/ban-ts-comment */
import User from '../user/user.model';
import { Transaction } from './payment.model';

const myTransaction = async (id: string) => {
  console.log('clicked...');
  const result = await Transaction.find({ user_id: id }).sort({
    createdAt: -1,
  });
  return result;
};

// const ALlTransaction = async () => {
// const result = await Transaction.find({}).sort({ createdAt: -1 });
// console.log(result, 'user details ---result');
// return result;
// };

const ALlTransaction = async () => {
  const transactions = await Transaction.find({}).sort({ createdAt: -1 });

  const userIds = [
    ...new Set(
      transactions
        .map(transaction => transaction.user_id)
        .filter(userId => userId),
    ),
  ];

  const users = await User.find({ _id: { $in: userIds } });

  const userMap = new Map(users.map(user => [user._id.toString(), user]));

  const result = transactions.map(transaction => ({
    transaction,
    user:
      //@ts-ignore
      userMap.get(transaction.user_id && transaction.user_id.toString()) ||
      null,
  }));

  return result;
};

const AllPartnerTransaction = async (id: string) => {
  const transactions = await Transaction.find({ hotel_id: id }).sort({
    createdAt: -1,
  });

  const transactionUserIds = transactions
    .filter(ts => ts.user_id)
    .map(ts => ts.user_id);

  const users = await User.find({ _id: { $in: transactionUserIds } });
  const resultWithUserInfo = transactions.map(transaction => {
    const user = users.find(
      user =>
        user &&
        transaction.user_id &&
        user._id.toString() === transaction.user_id.toString(),
    );
    return {
      user,
      transaction,
    };
  });

  return resultWithUserInfo;
};

export const TransactionService = {
  myTransaction,
  ALlTransaction,
  AllPartnerTransaction,
};
