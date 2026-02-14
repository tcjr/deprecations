<template>
  <div class="p-6 mb-20">
    <h1 class="font-bold text-2xl">Theme viewer</h1>
    <p class="py-3">Here are how the DaisyUI components render with the current
      theme.</p>

    <div class="divider my-8">Buttons</div>
    <button type="button" class="btn">Default</button>
    <button type="button" class="btn btn-neutral">Neutral</button>
    <button type="button" class="btn btn-primary">Primary</button>
    <button type="button" class="btn btn-secondary">Secondary</button>
    <button type="button" class="btn btn-accent">Accent</button>
    <button type="button" class="btn btn-ghost">Ghost</button>
    <button type="button" class="btn btn-link">Link</button>

    <div class="divider my-8">Outline Buttons</div>
    <button type="button" class="btn btn-outline">Default</button>
    <button type="button" class="btn btn-outline btn-neutral">Neutral</button>
    <button type="button" class="btn btn-outline btn-primary">Primary</button>
    <button
      type="button"
      class="btn btn-outline btn-secondary"
    >Secondary</button>
    <button type="button" class="btn btn-outline btn-accent">Accent</button>

    <div class="divider my-8">Links</div>

    <div>
      <div class="flex flex-row items-center gap-4">
        <div class="flex gap-3">
          <a href="#" class="link">Default</a>
          <a href="#" class="link link-primary">Primary</a>
          <a href="#" class="link link-secondary">Secondary</a>
          <a href="#" class="link link-accent">Accent</a>
        </div>
        <div class="divider divider-horizontal">OR</div>
        <div class="flex gap-3">
          <a href="#" class="link link-hover">Default</a>
          <a href="#" class="link link-hover link-primary">Primary</a>
          <a href="#" class="link link-hover link-secondary">Secondary</a>
          <a href="#" class="link link-hover link-accent">Accent</a>
        </div>
      </div>
    </div>

    <div class="divider my-8">Alerts</div>

    <div class="flex flex-col gap-2">
      <div role="alert" class="alert alert-info">
        <span>12 unread messages. Tap to see. (info)</span>
      </div>
      <div role="alert" class="alert alert-success">
        <span>Your purchase has been confirmed! (success)</span>
      </div>
      <div role="alert" class="alert alert-warning">
        <span>Warning: Invalid email address! (warning)</span>
      </div>
      <div role="alert" class="alert alert-error">
        <span>Error! Task failed successfully. (error)</span>
      </div>
    </div>

    <div class="divider my-8">Cards</div>

    <div class="flex justify-around">
      <div class="card bg-base-100 w-1/4 shadow-sm">
        <figure class="bg-base-content aspect-2/1">
          <img
            {{! src="https://emberjs.com/images/brand/ember-1c-on-dark-bg.svg" }}
            {{! src="https://emberjs.com/images/brand/ember-4c.svg" }}
            src="/images/ember-new-red.svg"
            alt="Ember"
          />
        </figure>
        <div class="card-body">
          <h2 class="card-title">Card Title</h2>
          <p>A card component has a figure, a body part, and inside body there
            are title and actions parts</p>
          <div class="card-actions justify-end">
            <button type="button" class="btn btn-primary btn-sm">Do It</button>
            <button type="button" class="btn btn-sm">Cancel</button>
          </div>
        </div>
      </div>

      <div class="card bg-base-100 w-1/4 shadow-sm">
        <figure class="bg-primary aspect-2/1">
          <img
            src="https://emberjs.com/images/brand/ember-data-1c-on-dark-bg.svg"
            alt="Ember Data"
          />
        </figure>
        <div class="card-body">
          <h2 class="card-title">Card Title</h2>
          <p>A card component has a figure, a body part, and inside body there
            are title and actions parts</p>
          <div class="card-actions justify-end">
            <button type="button" class="btn btn-primary btn-sm">Do It</button>
            <button type="button" class="btn btn-ghost btn-sm">Cancel</button>
          </div>
        </div>
      </div>

      <div class="card bg-base-100 w-1/4 shadow-sm">
        <figure class="bg-base-content aspect-2/1">
          <img
            src="https://emberjs.com/images/brand/ember-cli-1c-on-dark-bg.svg"
            alt="Ember CLI"
          />
        </figure>
        <div class="card-body">
          <h2 class="card-title">Card Title</h2>
          <p>A card component has a figure, a body part, and inside body there
            are title and actions parts</p>
          <div class="card-actions justify-end">
            <button type="button" class="btn btn-primary btn-sm">Do It</button>
            <button type="button" class="btn btn-link btn-sm">Cancel</button>
          </div>
        </div>
      </div>
    </div>

    <div class="divider my-8">Badges</div>
    <div>
      <div class="badge badge-primary">Primary</div>
      <div class="badge badge-secondary">Secondary</div>
      <div class="badge badge-accent">Accent</div>
      <div class="badge badge-neutral">Neutral</div>
      <div class="badge badge-info">Info</div>
      <div class="badge badge-success">Success</div>
      <div class="badge badge-warning">Warning</div>
      <div class="badge badge-error">Error</div>
    </div>

    <div class="divider my-8">Outline Badges</div>
    <div>
      <div class="badge badge-outline badge-primary">Primary</div>
      <div class="badge badge-outline badge-secondary">Secondary</div>
      <div class="badge badge-outline badge-accent">Accent</div>
      <div class="badge badge-outline badge-neutral">Neutral</div>
    </div>
  </div>
</template>
