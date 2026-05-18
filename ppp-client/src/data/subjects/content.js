import { DSA_CONTENT }    from './content/dsa.js';
import { DBMS_CONTENT }   from './content/dbms.js';
import { OOPS_CONTENT }   from './content/oops.js';
import { OS_CONTENT }     from './content/os.js';
import { CN_CONTENT }     from './content/cn.js';
import { SE_COA_CONTENT } from './content/se_coa.js';
import { SYSDEV_CONTENT } from './content/system_webdev.js';

export const SUBJECT_CONTENT = {
  ...DSA_CONTENT,
  ...DBMS_CONTENT,
  ...OOPS_CONTENT,
  ...OS_CONTENT,
  ...CN_CONTENT,
  ...SE_COA_CONTENT,
  ...SYSDEV_CONTENT,
};
