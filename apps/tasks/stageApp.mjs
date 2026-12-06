import fse from 'fs-extra';

const srcDir = `app`;
const destDir = `../../UIs/angular/projects/tasks/src/AIRport/apps/@airline/tasks/`;

fse.copySync(srcDir, destDir, { overwrite: true })
