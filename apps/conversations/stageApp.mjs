import fse from 'fs-extra';

const srcDir = `app`;
const destDir = `../../UIs/angular/projects/conversations/public/AIRport/apps/@airline/conversations/`;

fse.copySync(srcDir, destDir, { overwrite: true })
