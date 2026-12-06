import fse from 'fs-extra';

const srcDir = `app`;
const destDir = `../../UIs/angular/projects/conversations/src/AIRport/apps/@airline/topics/`;

fse.copySync(srcDir, destDir, { overwrite: true })
