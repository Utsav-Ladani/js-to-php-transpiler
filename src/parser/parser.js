import parser from '@babel/parser';

class Parser {
  parse(code) {
    return parser.parse(code, {
      sourceType: 'module',
    });
  }
}

export default new Parser();
