/*!
 * Athena Framework JavaScript
 *
 * Bundles Bootstrap's JavaScript plugins (minus Carousel) with Athena's own
 * modules. The bundle exposes the plugins on `window.bootstrap`, exactly as
 * Bootstrap's own bundle does, so Bootstrap's documented JavaScript API works
 * unchanged on Athena sites.
 *
 * Bootstrap also registers each plugin with jQuery when jQuery is present on
 * the page (e.g. `$('#myModal').modal('show')`). Athena v2 no longer requires
 * jQuery and its documentation does not use that bridge; it is deprecated and
 * will be removed in Athena v3 along with Bootstrap 6.
 */

// NOTE: Athena intentionally does not include Bootstrap's carousel. The UCF
// brand guidelines prohibit rotating sliders and carousels.
import Alert from 'bootstrap/js/src/alert.js';
import Button from 'bootstrap/js/src/button.js';
import Collapse from 'bootstrap/js/src/collapse.js';
import Dropdown from 'bootstrap/js/src/dropdown.js';
import Modal from 'bootstrap/js/src/modal.js';
import Offcanvas from 'bootstrap/js/src/offcanvas.js';
import Popover from 'bootstrap/js/src/popover.js';
import ScrollSpy from 'bootstrap/js/src/scrollspy.js';
import Tab from 'bootstrap/js/src/tab.js';
import Toast from 'bootstrap/js/src/toast.js';
import Tooltip from 'bootstrap/js/src/tooltip.js';

import {
  initCollapseKeyboard
} from './athena/collapse-keyboard.js';

initCollapseKeyboard();

export {
  Alert,
  Button,
  Collapse,
  Dropdown,
  Modal,
  Offcanvas,
  Popover,
  ScrollSpy,
  Tab,
  Toast,
  Tooltip
};
