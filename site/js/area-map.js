/* Service area map. Needs Leaflet and js/area-outline.js loaded first.
   The outline is the OpenStreetMap coastline from Mill Bay south, with the
   District of Sooke's real boundary as the west edge (~2000 points).
   Every element with [data-area-map] gets its own static map. */
(function () {
  if (!window.L) return;
  var els = document.querySelectorAll('[data-area-map]');
  if (!els.length) return;

  // Unpack js/area-outline.js (compact deltas, x 1e4) to [lat, lng].
  var raw = (window.VICTRA_AREA || '').split(',').map(Number), area = [], lat = 0, lng = 0;
  for (var i = 0; i + 1 < raw.length; i += 2) { lat += raw[i]; lng += raw[i + 1]; area.push([lat / 1e4, lng / 1e4]); }
  if (area.length < 3) return;

  // The ring runs along the coast, then jumps inland at Mill Bay (by far its
  // longest segment) and follows the drawn line and Sooke's boundary home.
  // Split there: the coast is drawn solid, the inland edge dashed.
  var cut = 0, longest = 0;
  for (var j = 0; j + 1 < area.length; j++) {
    var d = Math.pow(area[j + 1][0] - area[j][0], 2) + Math.pow(area[j + 1][1] - area[j][1], 2);
    if (d > longest) { longest = d; cut = j; }
  }
  var coast = area.slice(0, cut + 1), inland = area.slice(cut);

  // Place names in the site's label style. side: which side of the dot the name sits.
  var towns = [
    { name: 'Mill Bay', at: [48.6505, -123.5530], side: 'l' },
    { name: 'Sidney',   at: [48.6500, -123.3990], side: 'r' },
    { name: 'Saanich',  at: [48.4840, -123.3810], side: 'r' },
    { name: 'Victoria', at: [48.4284, -123.3656], side: 'r' },
    { name: 'Langford', at: [48.4500, -123.5050], side: 'l' },
    { name: 'Sooke',    at: [48.3740, -123.7270], side: 'u' }
  ];

  Array.prototype.forEach.call(els, function (el) {
    var map = L.map(el, {
      zoomControl: false, attributionControl: true,
      dragging: false, touchZoom: false, doubleClickZoom: false,
      scrollWheelZoom: false, boxZoom: false, keyboard: false, tap: false,
      zoomSnap: 0.05
    });
    map.attributionControl.setPrefix(false);

    // Esri light grey canvas, base only: our own labels replace its place names. No API key.
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 16,
      minNativeZoom: 10,   // coarser tile levels print "British Columbia" across the area; scale z10 down instead
      attribution: 'Tiles &copy; Esri, HERE, Garmin &middot; &copy; OpenStreetMap contributors'
    }).addTo(map);

    // smoothFactor simplifies on screen at this scale, so harbours read as shape, not squiggle.
    var shape = L.polygon(area, {
      stroke: false, fillColor: '#2aa7d8', fillOpacity: 0.24,   // --cyan
      smoothFactor: 2.5, interactive: false
    }).addTo(map);
    L.polyline(coast, {
      color: '#0a6d96', weight: 1, opacity: 0.55,               // --link
      smoothFactor: 2.5, interactive: false
    }).addTo(map);
    L.polyline(inland, {
      color: '#0a6d96', weight: 1, opacity: 0.7, dashArray: '4 4',
      smoothFactor: 2.5, interactive: false
    }).addTo(map);

    towns.forEach(function (t) {
      L.marker(t.at, {
        interactive: false, keyboard: false,
        icon: L.divIcon({ className: 'area-pin ' + t.side, iconSize: [0, 0], html: '<i></i><span>' + t.name + '</span>' })
      }).addTo(map);
    });

    function fit() { map.invalidateSize(); map.fitBounds(shape.getBounds(), { padding: [18, 18] }); }
    fit();
    window.addEventListener('resize', fit);
  });
})();
