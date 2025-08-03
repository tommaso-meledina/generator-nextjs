import Generator from 'yeoman-generator';

export default class NextJsGenerator extends Generator {

  constructor(args, options) {
    super(args, options);
  }

  async prompting() {
    this.answers = await this.prompt([
      {
        type: 'input',
        name: 'projectName',
        message: 'What is the name of your project (use kebab-case or I will break)?',
        default: 'node-typescript-project',
      }
    ]);
  }

  writing() {
    const { projectName } = this.answers;

    const kebabCaseRegex = /^[a-z]+(-[a-z]+)*$/;
    if (!kebabCaseRegex.test(projectName)) {
      throw new Error( `Project name ${projectName} is not in kebab-case!`);
    }

    const projectNameKebab = projectName;
    const projectNamePascal = projectName.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join('');
    const projectNameCamel = projectNamePascal.charAt(0).toLowerCase() + projectNamePascal.slice(1);
    const projectNameUpperSnake = projectName.toUpperCase().replace(/-/g, '_');
    const projectNameLowerSnake =projectNameUpperSnake.toLowerCase();

    // Copy configuration files
    this.fs.copyTpl(
      this.templatePath('package.json'),
      this.destinationPath('package.json'),
      { projectNameKebab, projectNamePascal, projectNameCamel, projectNameUpperSnake, projectNameLowerSnake }
    );
    this.fs.copyTpl(
      this.templatePath('.env'),
      this.destinationPath('.env'),
      { projectNameKebab, projectNamePascal, projectNameCamel, projectNameUpperSnake, projectNameLowerSnake }
    );
    this.fs.copyTpl(
      this.templatePath('README.md'),
      this.destinationPath('README.md'),
      { projectNameKebab, projectNamePascal, projectNameCamel, projectNameUpperSnake, projectNameLowerSnake }
    );
    this.fs.copyTpl(
      this.templatePath('sonar-project.properties'),
      this.destinationPath('sonar-project.properties'),
      { projectNameKebab, projectNamePascal, projectNameCamel, projectNameUpperSnake, projectNameLowerSnake }
    );

    this.fs.copy(this.templatePath('.dockerignore'), this.destinationPath('.dockerignore'));
    this.fs.copy(this.templatePath('.eslintignore'), this.destinationPath('.eslintignore'));
    this.fs.copy(this.templatePath('.eslintrc.json'), this.destinationPath('.eslintrc.json'));
    this.fs.copy(this.templatePath('.gitignore'), this.destinationPath('.gitignore'));
    this.fs.copy(this.templatePath('.prettierrc'), this.destinationPath('.prettierrc'));
    this.fs.copy(this.templatePath('commitlint.config.js'), this.destinationPath('commitlint.config.js'));
    this.fs.copy(this.templatePath('Dockerfile'), this.destinationPath('Dockerfile'));
    this.fs.copy(this.templatePath('generate-react-cli.json'), this.destinationPath('generate-react-cli.json'));
    this.fs.copy(this.templatePath('jest.config.js'), this.destinationPath('jest.config.js'));
    this.fs.copy(this.templatePath('jest.fix.ts'), this.destinationPath('jest.fix.js'));
    this.fs.copy(this.templatePath('jest.setup.js'), this.destinationPath('jest.setup.js'));
    this.fs.copy(this.templatePath('next.config.mjs'), this.destinationPath('next.config.mjs'));
    this.fs.copy(this.templatePath('node-autochglog.config.json'), this.destinationPath('node-autochglog.config.json'));
    this.fs.copy(this.templatePath('tsconfig.json'), this.destinationPath('tsconfig.json'));

    // Create the src directory structure
    this.fs.copyTpl(this.templatePath('src/**/*'), this.destinationPath('src'),
    { projectNameKebab, projectNamePascal, projectNameCamel, projectNameUpperSnake, projectNameLowerSnake });
    
    // Copy the public directory
    this.fs.copy(this.templatePath('public/**/*'), this.destinationPath('public'));

    // Copy the styles directory
    this.fs.copy(this.templatePath('styles/**/*'), this.destinationPath('styles'));

    // Copy the templates directory
    this.fs.copy(this.templatePath('templates/**/*'), this.destinationPath('templates'));
  }

  end() {
    this.log('Project setup complete. Happy coding!');
  }
};
