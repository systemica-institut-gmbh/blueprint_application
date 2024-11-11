# blueprint_application

## Import the blueprint which would not be necessary

git submodule add https://github.com/user/repo.git path/to/submodule

->

git submodule add https://github.com/RRFOORG/blueprint_function.git ./blueprint

## Update to the latest bluerpint function

git submodule update --init --recursive

-->

git submodule update --remote ./blueprint

## To run app for development

cd docker/development && docker-compose up --build

## To run app for production

cd docker/production && docker-compose up --build

# Setting Up

## Creating `.env`

`.env` can be created either manually or through scripts. Both are feasible solution, it completely depends what you want to accomplish.

To run this application, we need two `.env`.

We can have 4 different `.env`:

- `.env.production` for production
- `.env.staging` for staging
- `.env.development` for development
- `.env.example` for example purpose, it will be copied to make three other variant.

Only `.env.example` will be tracked / pushed to the github. As it will be our base skeleton but won't contain any real values.to

`/backend` and `/shared` directory requires the env.

To create `.env.{env_scope}`, you can either duplicate the `.env.example` or use existing scripts (`scripts/create-env.js`).

To run the `scripts/create-env.js`:

- `node scripts/create-env.js <backend|shared|both> <development|staging>`

Where,

- `<backend|shared|both>` - Required: Which folder to choose.
- `<development|staging>` - Required: Which scope to choice.

We can also add the `--default` flag to automatically use all default values from `.env.example`

- `node --default scripts/create-env.js <backend|shared|both> <development|staging>`


