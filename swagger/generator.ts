import fs from "fs";
import path from "path";
import yaml from "yaml";
import { Project, ts, FunctionDeclaration } from "ts-morph";
import {
  OpenApiGeneratorV3,
  OpenAPIRegistry,
} from "@asteasolutions/zod-to-openapi";
import { z } from "zod";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";

extendZodWithOpenApi(z);

export const registry = new OpenAPIRegistry();

export const bearerAuth = registry.registerComponent(
  "securitySchemes",
  "bearerAuth",
  {
    type: "http",
    scheme: "bearer",
    bearerFormat: "JWT",
  }
);

const project = new Project({
  tsConfigFilePath: path.join(__dirname, "../backend/tsconfig.json"),
});

const analyzeRoutes = async (route: string, filePath: string) => {
  const sourceFile = project.getSourceFileOrThrow(filePath);

  const routes: { method: string; route: string; handler: string }[] = [];

  sourceFile.forEachDescendant((node) => {
    /*
      use keyword: 
      router.use("/cms", cmsRoutes);
      router.use(blueprintRoutes);
    */
    if (
      node.isKind(ts.SyntaxKind.CallExpression) &&
      node.getText().includes("use")
    ) {
      let route = "";
      for (const argument of node.getArguments()) {
        // get route from the first argument
        if (argument.isKind(ts.SyntaxKind.StringLiteral)) {
          route = argument.getText().replace(/"/g, "");
        }
        // get handler from the next arguments
        // middleware will be called but will not be added to the routes (need to be optimized)
        if (argument.isKind(ts.SyntaxKind.Identifier)) {
          // console.log(argument.getDefinitions()[0].compilerObject.fileName);
          /*
            if the fileName end with Controller, we won't do line by line analysis. 
            Rather we will go to that particular function that is defined in the argument. 
            After going to that function, we will analyze the function and get the validation function from there.
          */
          if (
            argument
              .getDefinitions()[0]
              .compilerObject.fileName.includes("Controller")
          ) {
            console.log(
              "Controller",
              argument.getDefinitions()[0].compilerObject.fileName
            );

            const controller = project.getSourceFileOrThrow(
              argument.getDefinitions()[0].compilerObject.fileName
            );

            controller.forEachDescendant((node) => {
              if (
                node.isKind(ts.SyntaxKind.FunctionDeclaration) &&
                node.getName() === argument.getText()
              ) {
                const functionNode = node as FunctionDeclaration;

                functionNode.forEachDescendant((node) => {
                  if (
                    node.isKind(ts.SyntaxKind.CallExpression) &&
                    node.getText().includes("validation")
                  ) {
                    const validationFunction = node.getText().split("(")[0];
                    console.log(validationFunction);
                    
                  }
                });
              }
            });
          } else {
            // console.log("Calling non-controller function");
            analyzeRoutes(
              route,
              argument.getDefinitions()[0].compilerObject.fileName
            );
          }
        }
      }
    }

    /*
      verb keyword: 
      router.post("/getById", getById);
      router.post("/updateUserDetails", updateUserDetails);
      router.patch("/updateUserNote", updateUserNote);
      router.post("/updateUserEmailPass", updateUserEmailPass);
      router.post("/bank", createUserBank);
      router.post("/discount", setDiscount);
      router.get("/get-users-and-anonusers", getAllUserAndAnnonUsers);

      router is a variable name, so it can be anything, we need to determine the router variable with Express Router Type and then find the route from there.
    */
    if (
      node.isKind(ts.SyntaxKind.CallExpression) &&
      node.getText().includes("router.")
    ) {
      let method = "";
      let endpoint = "";
      let handler = "";
      let handlerSourceFilePath = "";
      let handlerIdentifier = null;
      for (const argument of node.getArguments()) {
        if (argument.isKind(ts.SyntaxKind.StringLiteral)) {
          endpoint = argument.getText().replace(/"/g, "");
        }
        if (argument.isKind(ts.SyntaxKind.Identifier)) {
          handler = argument.getText();
          handlerSourceFilePath =
            argument.getDefinitions()[0].compilerObject.fileName;
          handlerIdentifier = argument;
        }
      }

      if (node.getFirstChild()?.getText().includes("post")) {
        method = "POST";
      } else if (node.getFirstChild()?.getText().includes("get")) {
        method = "GET";
      } else if (node.getFirstChild()?.getText().includes("put")) {
        method = "PUT";
      } else if (node.getFirstChild()?.getText().includes("patch")) {
        method = "PATCH";
      } else if (node.getFirstChild()?.getText().includes("delete")) {
        method = "DELETE";
      }

      console.log({ method, route: `${route}${endpoint}`, handler });

      const handlerSourceFile = project.getSourceFileOrThrow(handlerSourceFilePath);

      let importPath = null;
      handlerSourceFile.forEachDescendant((node) => {
        if (node.isKind(ts.SyntaxKind.ImportDeclaration) && node.getText().includes("Validation")) {
          importPath = node.getModuleSpecifier().getText();
          console.log(importPath);
        }
      });

      console.log({ method, route: `${route}${endpoint}`, handler });

      handlerIdentifier?.getDefinitionNodes().forEach((node) => {
        // console.log("Kind: " + node.getKindName() + "Text: " + node.getText());
        node.forEachDescendant((node) => {
          // console.log("Descendant", node.getText());
          if (
            node.isKind(ts.SyntaxKind.CallExpression) && 
            node.getText().includes("Validation")
          ) {
            const validationFunction = node.getText().split("(")[0];
            console.log(validationFunction);
          }
        });
      });
      // rather than going line by line, we will go to the function and then analyze the function to get the validation function
      // we can just search in handlerFile for the function with the name of the handler
      // validation line looks like -  const validationError = await userIdValidation(req);
      // handlerFile.forEachDescendant((node) => {
      //   console.log("Node Name", node.getText());
      //   if (
      //     node.isKind(ts.SyntaxKind.FunctionDeclaration) &&
      //     node.getName() === handler
      //   ) {
      //     const functionNode = node as FunctionDeclaration;
      //     console.log("Function", functionNode.getName());
      //     functionNode.forEachDescendant((node) => {
      //       if (
      //         node.isKind(ts.SyntaxKind.CallExpression) &&
      //         node.getText().includes("Validation")
      //       ) {
      //         const validationFunction = node.getText().split("(")[0];
      //         console.log(validationFunction);
      //       }
      //     });
      //   }
      // });
    }
  });

  return routes;
};

(async () => {
  const routes = await analyzeRoutes(
    "/api",
    path.join(__dirname, "../backend/api/routes/index.ts")
  );

  // schemas.forEach((schema) => {
  //   console.log(schema);
  // });
  return;

  const generator = new OpenApiGeneratorV3(registry.definitions);
  const docs = generator.generateDocument({
    openapi: "3.0.0",
    info: {
      version: process.env.SWAGGER_VERSION ?? "0.0.1",
      title: process.env.SWAGGER_TITLE ?? "Blueprint API",
      description:
        process.env.SWAGGER_DESCRIPTION ?? "API for Blueprint Application",
    },
    servers: [
      {
        url: `${process.env.SWAGGER_SERVICE_HOST ?? ""}/api/`,
      },
    ],
  });

  const fileContent = yaml.stringify(docs);

  fs.writeFileSync(`${__dirname}/swagger.yml`, fileContent, {
    encoding: "utf-8",
  });
})();
