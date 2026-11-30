<!--
  CAPITAL WASTELANDS / viewforum_body / ModernBB / v0.3
  {BOARD_INDEX} y {TOPICS_LIST_BOX} son renderizados por Foroactivo.
  No requiere reemplazar topics_list_box: preservamos marcadores,
  multiselección y moderación nativos.
-->
<div id="cw-viewforum-root" class="cw-page-shell cw-zone-page" data-cw-forum-id="{FORUM_ID}">
  <header class="cw-zone-head cw-frame" aria-labelledby="cw-zone-title">
    <div class="cw-zone-identification">
      <div class="cw-zone-overline">
        <span class="cw-kicker">Departamento de archivos · Yermo Capital</span>
        <span class="cw-zone-frequency">Frecuencia regional / Sector {FORUM_ID}</span>
      </div>
      <h1 id="cw-zone-title"><a href="{U_VIEW_FORUM}">{FORUM_NAME}</a></h1>
      <div class="cw-zone-path">
        <a href="{U_INDEX}">{L_INDEX}</a> {NAV_CAT_DESC}
      </div>
      <div class="cw-zone-description">{SINGLE_FORUM_DESC}</div>
      <div class="cw-zone-head-badges" aria-label="Estado de la zona">
        <span><i aria-hidden="true"></i> Archivo disponible</span>
        <span data-cw-topic-count aria-live="polite">Comprobando registros…</span>
      </div>
    </div>
    <div class="cw-zone-tools cw-panel">
      <div class="cw-zone-tool-title">
        <span class="cw-kicker">Terminal de consultas</span>
        <strong>Acceso a expedientes</strong>
      </div>
      <form class="cw-zone-search" method="get" id="forum-search" action="{S_SEARCHBOX_ACTION}" role="search">
        <label for="cw-forum-global-search">Buscar en Foroactivo</label>
        <div class="cw-zone-search-row">
          <input class="inputbox search" id="cw-forum-global-search" type="search" name="search_keywords" placeholder="Buscar en este foro…" />
          <button type="submit" class="cw-zone-search-submit" aria-label="Buscar temas en el foro">BUSCAR</button>
        </div>
        <input type="hidden" value="{SEARCH_WHERE}" name="search_where" />
      </form>
      <!-- BEGIN switch_user_authpost -->
      <a href="{U_POST_NEW_TOPIC}" accesskey="n" rel="nofollow" class="cw-zone-new-topic button1">
        <span aria-hidden="true">+</span> {L_POST_NEW_TOPIC}
      </a>
      <!-- END switch_user_authpost -->
    </div>
  </header>

  <div class="cw-zone-topbar">
    <div class="cw-zone-topbar-label"><span class="cw-kicker">Registro activo de la región</span><strong>Índice de expedientes</strong></div>
    <div class="pagination">{PAGINATION}</div>
    <!-- BEGIN show_plus_menu -->
    <div class="cw-zone-read-link"><a href="{U_MARK_READ}">{L_MARK_TOPICS_READ}</a></div>
    <script type="text/javascript">
      var url_newposts = '{U_NEWPOSTS_JS_PLUS_MENU}';
      var url_egosearch = '{U_EGOSEARCH_JS_PLUS_MENU}';
      var url_unanswered = '{U_UNANSWERED_JS_PLUS_MENU}';
      var url_watchsearch = '{U_WATCHSEARCH_JS_PLUS_MENU}';
      insert_plus_menu_new('f{FORUM_ID}&amp;f={FORUM_ID}','{JS_SESSION_ID}', {JS_AUTH_FAVOURITES});
    </script>
    <!-- END show_plus_menu -->
  </div>

  <section class="cw-sector-subforums" aria-label="Subforos disponibles">
    {BOARD_INDEX}
  </section>

  <section class="cw-zone-records" aria-labelledby="cw-zone-records-title">
    <header class="cw-zone-records-head cw-frame">
      <div class="cw-zone-records-title">
        <span class="cw-kicker">Índice de operaciones y comunicaciones</span>
        <h2 id="cw-zone-records-title">Expedientes registrados</h2>
        <p>Informes, misiones, encuentros y transmisiones del sector.</p>
      </div>
      <div class="cw-zone-records-controls">
        <label for="cw-topic-filter">Filtro local de esta página</label>
        <div class="cw-topic-filter-field">
          <input id="cw-topic-filter" type="search" autocomplete="off" placeholder="Filtrar expedientes visibles…" aria-controls="cw-native-topics" />
          <button type="button" data-cw-filter-clear aria-label="Limpiar filtro">×</button>
        </div>
        <small data-cw-filter-count aria-live="polite">Leyendo expedientes…</small>
      </div>
    </header>

    <!-- Importante: se mantiene el template nativo topics_list_box -->
    <div class="cw-topics-native" id="cw-native-topics">
      {TOPICS_LIST_BOX}
    </div>
    <p class="cw-filter-empty" data-cw-filter-empty hidden>
      No encontramos expedientes con esos términos en esta página. Prueba otra búsqueda
      o utiliza la terminal del foro para buscar en todo el archivo.
    </p>
  </section>

  <div class="cw-zone-bottom-actions">
    <div class="pagination">{PAGINATION}</div>
    <div class="cw-zone-action-links">
      {S_WATCH_FORUM}
      <a href="{U_MARK_READ}">{L_MARK_TOPICS_READ}</a>
      <!-- BEGIN switch_user_authpost -->
      <a href="{U_POST_NEW_TOPIC}" accesskey="n" rel="nofollow" class="button1">{L_POST_NEW_TOPIC}</a>
      <!-- END switch_user_authpost -->
    </div>
  </div>

  <section class="cw-zone-footer-grid" aria-label="Información del foro">
    <div class="cw-zone-permissions cw-frame">
      <span class="cw-kicker">Permisos operativos</span>
      <h3>Autorizaciones del sector</h3>
      <p>{S_AUTH_LIST}</p>
    </div>
    <div class="cw-zone-moderation cw-frame">
      <span class="cw-kicker">Personal a cargo</span>
      <h3>Vigilancia y supervisión</h3>
      <p>{L_MODERATOR}: {MODERATORS}</p>
      <div class="cw-zone-connected">{LOGGED_IN_USER_LIST}</div>
    </div>
  </section>

  <form action="{S_JUMPBOX_ACTION}" method="get" name="jumpbox" onsubmit="if(document.jumpbox.f.value == -1){return false;}" class="cw-zone-jump">
    <label for="cw-jump-target">{L_JUMP_TO}:</label>
    <span class="cw-zone-jump-select">{S_JUMPBOX_SELECT}</span>
    <input type="submit" class="button2" value="{L_GO}" />
  </form>

  <!-- BEGIN switch_legend -->
  <details class="cw-zone-legend cw-frame">
    <summary>Interpretar indicadores de actividad</summary>
    <ul id="picture_legend">
      <li><img src="{FOLDER_NEW_IMG}" alt="" />{L_FOLDER_NEW_IMG}</li>
      <li><img src="{FOLDER_HOT_NEW_IMG}" alt="" />{L_FOLDER_HOT_NEW_IMG}</li>
      <li><img src="{FOLDER_LOCKED_NEW_IMG}" alt="" />{L_FOLDER_LOCKED_NEW_IMG}</li>
      <li><img src="{FOLDER_IMG}" alt="" />{L_FOLDER_IMG}</li>
      <li><img src="{FOLDER_HOT_IMG}" alt="" />{L_FOLDER_HOT_IMG}</li>
      <li><img src="{FOLDER_LOCKED_IMG}" alt="" />{L_FOLDER_LOCKED_IMG}</li>
      <li><img src="{FOLDER_ANNOUNCE_IMG}" alt="" />{L_FOLDER_ANNOUNCE_IMG}</li>
      <li><img src="{FOLDER_STICKY_IMG}" alt="" />{L_FOLDER_STICKY_IMG}</li>
      <li><img src="{FOLDER_GLOBAL_ANNOUNCE_IMG}" alt="" />{L_FOLDER_GLOBAL_ANNOUNCE_IMG}</li>
    </ul>
  </details>
  <!-- END switch_legend -->
</div>
