import { hasSiteAccess, requestSiteAccess } from './site_access.js';

const $ = id => document.getElementById(id);

function render(ok) {
  $('need').classList.toggle('hidden', ok);
  $('done').classList.toggle('hidden', !ok);
}

$('allow').addEventListener('click', () => {
  requestSiteAccess().then(ok => {
    $('denied').classList.toggle('hidden', ok);
    render(ok);
  });
});

hasSiteAccess().then(render);
