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

docker-compose -f docker-compose.dev.yml up --build

## To run app for production

docker-compose up --build
