export default class TransformContext {
  constructor() {
    this.scopeStack = [new Map()];
    this.currentScopeVariables = new Set();
  }

  defineVariable(name) {
    this.currentScopeVariables.add(name);
    this.scopeStack[this.scopeStack.length - 1].set(name, true);
  }

  has(name) {
    return this.currentScopeVariables.has(name);
  }

  getVisibleVariables() {
    return this.currentScopeVariables;
  }

  pushScope() {
    this.scopeStack.push(new Map());
  }

  popScope() {
    this.scopeStack.pop();
  }
}
