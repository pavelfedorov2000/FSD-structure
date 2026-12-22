const BEM_PATTERN =
  '^[a-z][a-z0-9]*(-[a-z0-9]+)*(__[a-z0-9]+(-[a-z0-9]+)*)?(--[a-z0-9]+(-[a-z0-9]+)*)?$';

export default {
  extends: ['stylelint-config-standard-scss'],
  rules: {
    'at-rule-disallowed-list': ['extend'],
    'selector-class-pattern': [
      BEM_PATTERN,
      { resolveNestedSelectors: true, message: 'Класс должен быть в формате БЭМ' },
    ],
  },
};
