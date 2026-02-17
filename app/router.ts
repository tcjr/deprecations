import EmberRouter from '@embroider/router';
import config from '#app/config/environment';

export default class Router extends EmberRouter {
  location = config.locationType;
  rootURL = config.rootURL;
}

Router.map(function () {
  this.route('id', { path: 'id/:deprecation_id' });
  this.route('all-deprecations');
  this.route('versions');
  this.route('projects');
  this.route('theme-test');
});
