/* ===================================================================
   Homerun Practice — uiModal.js
   Shared utility modal on a dedicated overlay (not #modal-overlay).
   =================================================================== */

window.HRP_MODAL = (function () {
  'use strict';

  var overlay = null;
  var box = null;
  var returnFocus = null;
  var dismissBound = false;
  var closeHandler = null;

  var FOCUSABLE = 'button, [href], input:not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])';

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    var k, val, i;
    if (attrs) {
      for (k in attrs) {
        if (!Object.prototype.hasOwnProperty.call(attrs, k)) continue;
        val = attrs[k];
        if (k === 'class') {
          node.className = val;
        } else if (k === 'text') {
          node.textContent = val;
        } else if (k === 'html') {
          node.innerHTML = val;
        } else if (
          k.indexOf('data-') === 0 ||
          k === 'for' ||
          k === 'list' ||
          k === 'role' ||
          k.indexOf('aria-') === 0
        ) {
          node.setAttribute(k, val);
        } else if (k in node) {
          node[k] = val;
        } else {
          node.setAttribute(k, val);
        }
      }
    }
    if (children) {
      for (i = 0; i < children.length; i++) {
        if (children[i]) node.appendChild(children[i]);
      }
    }
    return node;
  }

  function bindDismissOnce() {
    if (dismissBound || !overlay || typeof document === 'undefined') return;
    dismissBound = true;
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) close();
    });
    document.addEventListener('keydown', function (e) {
      var key = e.key || e.keyCode;
      if ((key === 'Escape' || key === 'Esc' || key === 27) && isOpen()) {
        close();
        return;
      }
      if (!isOpen() || (e.key !== 'Tab' && e.keyCode !== 9)) return;
      var focusables = getFocusable();
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  function ensureOverlay() {
    if (overlay) return;
    if (typeof document === 'undefined' || !document.body) return;
    box = el('div', {
      id: 'util-modal-box',
      class: 'modal-box',
      role: 'dialog',
      'aria-modal': 'true'
    });
    overlay = el('div', {
      id: 'util-modal-overlay',
      class: 'modal-overlay hidden no-print'
    }, [box]);
    document.body.appendChild(overlay);
    bindDismissOnce();
  }

  function getFocusable() {
    if (!box) return [];
    return Array.prototype.slice.call(box.querySelectorAll(FOCUSABLE));
  }

  function open(options) {
    if (typeof document === 'undefined') return;
    options = options || {};
    var title = options.title || '';
    var titleId = options.titleId || 'util-modal-title';
    var build = options.build;
    closeHandler = typeof options.onClose === 'function' ? options.onClose : null;

    ensureOverlay();
    if (!overlay || !box) return;

    box.innerHTML = '';
    box.setAttribute('aria-labelledby', titleId);
    box.appendChild(el('h3', { class: 'modal-title', id: titleId, text: title }));

    var api = {
      close: close,
      setTitle: function (text) {
        var heading = document.getElementById(titleId);
        if (heading) heading.textContent = text;
      },
      el: el
    };

    if (typeof build === 'function') {
      build(box, api);
    }

    returnFocus = document.activeElement;
    overlay.classList.remove('hidden');
    if (document.body) document.body.classList.add('modal-open');

    var focusables = getFocusable();
    if (focusables.length) {
      focusables[0].focus();
    } else {
      box.setAttribute('tabindex', '-1');
      box.focus();
    }
  }

  function close() {
    if (!overlay || !box) return;
    overlay.classList.add('hidden');
    box.innerHTML = '';
    if (typeof document !== 'undefined' && document.body) {
      var stillOpen = Array.prototype.some.call(document.querySelectorAll('.modal-overlay'), function (el) {
        return !el.classList.contains('hidden');
      });
      if (!stillOpen) document.body.classList.remove('modal-open');
    }
    if (
      returnFocus &&
      typeof returnFocus.focus === 'function' &&
      typeof document !== 'undefined' &&
      document.body &&
      document.body.contains(returnFocus)
    ) {
      returnFocus.focus();
    }
    returnFocus = null;
    if (closeHandler) {
      var cb = closeHandler;
      closeHandler = null;
      cb();
    }
  }

  function isOpen() {
    return !!(overlay && overlay.classList && !overlay.classList.contains('hidden'));
  }

  function confirmDialog(options) {
    options = options || {};
    return new Promise(function (resolve) {
      var settled = false;
      function finish(value) {
        if (settled) return;
        settled = true;
        resolve(!!value);
      }
      open({
        title: options.title || 'Please confirm',
        titleId: options.titleId || 'util-confirm-title',
        onClose: function () { finish(false); },
        build: function (modalBox, api) {
          modalBox.appendChild(el('p', { class: 'modal-copy', text: options.message || '' }));
          var actions = el('div', { class: 'modal-actions' });
          if (options.cancel !== false) {
            var cancelBtn = el('button', {
              type: 'button',
              class: 'btn-secondary',
              text: options.cancelLabel || 'Cancel'
            });
            cancelBtn.addEventListener('click', function () {
              finish(false);
              close();
            });
            actions.appendChild(cancelBtn);
          }
          var okBtn = el('button', {
            type: 'button',
            class: options.danger ? 'btn-danger' : '',
            text: options.okLabel || 'Continue'
          });
          okBtn.addEventListener('click', function () {
            finish(true);
            close();
          });
          actions.appendChild(okBtn);
          modalBox.appendChild(actions);
        }
      });
    });
  }

  function alertDialog(message, title) {
    return confirmDialog({
      title: title || 'Notice',
      message: message,
      cancel: false,
      okLabel: 'OK'
    });
  }

  function promptDialog(options) {
    options = options || {};
    return new Promise(function (resolve) {
      var settled = false;
      function finish(value) {
        if (settled) return;
        settled = true;
        resolve(value);
      }
      open({
        title: options.title || 'Enter a name',
        titleId: options.titleId || 'util-prompt-title',
        onClose: function () { finish(null); },
        build: function (modalBox, api) {
          if (options.message) {
            modalBox.appendChild(el('p', { class: 'modal-copy', text: options.message }));
          }
          var field = el('div', { class: 'pfield' });
          var inputId = 'util-prompt-input';
          field.appendChild(el('label', { for: inputId, text: options.label || 'Name' }));
          var input = el('input', {
            type: 'text',
            id: inputId,
            value: options.defaultValue || '',
            autocomplete: 'off'
          });
          field.appendChild(input);
          modalBox.appendChild(field);
          var actions = el('div', { class: 'modal-actions' });
          var cancelBtn = el('button', { type: 'button', class: 'btn-secondary', text: 'Cancel' });
          var okBtn = el('button', { type: 'button', text: options.okLabel || 'Save' });
          function submit() {
            var value = String(input.value || '').replace(/^\s+|\s+$/g, '');
            finish(value || options.emptyValue || '');
            close();
          }
          cancelBtn.addEventListener('click', function () {
            finish(null);
            close();
          });
          okBtn.addEventListener('click', submit);
          input.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') {
              e.preventDefault();
              submit();
            }
          });
          actions.appendChild(cancelBtn);
          actions.appendChild(okBtn);
          modalBox.appendChild(actions);
          setTimeout(function () { input.focus(); input.select(); }, 0);
        }
      });
    });
  }

  return {
    el: el,
    open: open,
    close: close,
    isOpen: isOpen,
    confirm: confirmDialog,
    alert: alertDialog,
    prompt: promptDialog
  };
}());
