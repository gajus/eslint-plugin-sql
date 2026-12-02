import { RuleCreator } from '@typescript-eslint/utils/eslint-utils';

export const createRule = RuleCreator((name) => {
  return `https://github.com/gajus/eslint-plugin-sql#eslint-plugin-sql-rules-${name}`;
});
