(function () {
  'use strict';

  // 1. Table of contents for posts with `toc:` in frontmatter
  var tocEl = document.getElementById('table-of-contents');
  var contentEl = document.getElementById('markdown-content');
  if (tocEl && contentEl) {
    var headings = contentEl.querySelectorAll('h2[id], h3[id], h4[id]');
    if (headings.length > 0) {
      var minLevel = 4;
      headings.forEach(function (h) {
        var lvl = parseInt(h.tagName.charAt(1), 10);
        if (lvl < minLevel) minLevel = lvl;
      });
      var title = document.createElement('p');
      title.className = 'toc-title';
      title.textContent = 'Contents';
      tocEl.appendChild(title);

      var rootUl = document.createElement('ul');
      var stack = [{ level: minLevel - 1, ul: rootUl }];
      headings.forEach(function (h) {
        var lvl = parseInt(h.tagName.charAt(1), 10);
        while (stack.length > 1 && stack[stack.length - 1].level >= lvl) {
          stack.pop();
        }
        if (lvl > stack[stack.length - 1].level + 1) {
          var parentLi = stack[stack.length - 1].ul.lastElementChild;
          if (parentLi) {
            var nested = document.createElement('ul');
            parentLi.appendChild(nested);
            stack.push({ level: lvl - 1, ul: nested });
          }
        }
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = '#' + h.id;
        a.textContent = h.textContent.trim();
        li.appendChild(a);
        stack[stack.length - 1].ul.appendChild(li);
      });
      tocEl.appendChild(rootUl);
      tocEl.hidden = false;
    }
  }

  // 2. Click-to-zoom lightbox for [data-zoomable] images
  var zoomImgs = document.querySelectorAll('img[data-zoomable]');
  if (zoomImgs.length > 0) {
    var dialog = document.createElement('dialog');
    dialog.className = 'lightbox';
    var fullImg = document.createElement('img');
    dialog.appendChild(fullImg);
    dialog.addEventListener('click', function () { dialog.close(); });
    document.body.appendChild(dialog);
    zoomImgs.forEach(function (img) {
      img.addEventListener('click', function () {
        fullImg.src = img.currentSrc || img.src;
        fullImg.alt = img.alt || '';
        dialog.showModal();
      });
    });
  }

  // 3. Copy button for fenced code blocks
  if (navigator.clipboard) {
    document.querySelectorAll('pre > code').forEach(function (code) {
      var pre = code.parentNode;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'copy-code';
      btn.textContent = 'Copy';
      btn.setAttribute('aria-label', 'Copy code to clipboard');
      btn.addEventListener('click', function () {
        navigator.clipboard.writeText(code.innerText).then(function () {
          btn.textContent = 'Copied';
          setTimeout(function () { btn.textContent = 'Copy'; }, 2000);
        });
      });
      pre.appendChild(btn);
    });
  }

  // 4. Client-side category and year filtering on /blog/
  var postList = document.getElementById('post-list');
  if (postList) {
    var items = postList.querySelectorAll('.post-item');
    var statusEl = document.getElementById('filter-status');
    var catLinks = document.querySelectorAll('.category-list a');

    var applyFilter = function (category, year, pushUrl) {
      var shown = 0;
      items.forEach(function (li) {
        var cats = (li.getAttribute('data-categories') || '').split(',');
        var matchCat = !category || cats.indexOf(category) !== -1;
        var matchYear = !year || li.getAttribute('data-year') === year;
        var visible = matchCat && matchYear;
        li.hidden = !visible;
        if (visible) shown += 1;
      });

      catLinks.forEach(function (a) {
        var c = a.getAttribute('data-filter-category');
        var isReset = a.hasAttribute('data-filter-reset');
        a.classList.toggle('active', (!category && !year && isReset) || (category && c === category));
      });

      if (statusEl) {
        if (category || year) {
          var label = year ? ('year ' + year) : category;
          var matchedLink = category && document.querySelector('[data-filter-category="' + category + '"]');
          if (matchedLink && matchedLink.getAttribute('data-filter-label')) {
            label = matchedLink.getAttribute('data-filter-label');
          }
          statusEl.innerHTML = '';
          var span = document.createElement('span');
          span.textContent = 'Showing ' + shown + (shown === 1 ? ' post' : ' posts') + ' in ' + label;
          var reset = document.createElement('a');
          reset.href = window.location.pathname;
          reset.textContent = 'Show all';
          reset.addEventListener('click', function (e) {
            e.preventDefault();
            applyFilter('', '', true);
          });
          statusEl.appendChild(span);
          statusEl.appendChild(reset);
          statusEl.hidden = false;
        } else {
          statusEl.hidden = true;
        }
      }

      if (pushUrl && window.history && window.history.replaceState) {
        var url = window.location.pathname;
        if (category) url += '?category=' + encodeURIComponent(category);
        else if (year) url += '?year=' + encodeURIComponent(year);
        window.history.replaceState(null, '', url);
      }
    };

    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[data-filter-category], a[data-filter-year], a[data-filter-reset]');
      if (!link) return;
      e.preventDefault();
      applyFilter(
        link.getAttribute('data-filter-category') || '',
        link.getAttribute('data-filter-year') || '',
        true
      );
    });

    var params = new URLSearchParams(window.location.search);
    applyFilter(params.get('category') || '', params.get('year') || '', false);
  }
})();
