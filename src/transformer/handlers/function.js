import scopeAnalyzer from "./scope-analyzer.js";

class FunctionHandler {
    transform(path, context) {
        const capturedVars = scopeAnalyzer.findCapturedVariables(
            path,
            context
        );

        path.node.capturedVariables = capturedVars;
    }
}

export default new FunctionHandler();