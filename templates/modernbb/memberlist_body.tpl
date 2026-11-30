<!-- CAPITAL WASTELANDS / MEMBERLIST / ModernBB v0.5
     Native sorting, pagination, member links and optional groups preserved. -->
<div id="cw-memberlist-root" class="cw-memberlist cw-personnel-directory">
  <header class="cw-personnel-head cw-frame">
    <div class="cw-personnel-heading">
      <span class="cw-kicker">Archivo de población / Terminal de control</span>
      <h1>{PAGE_TITLE}</h1>
      <p>Directorio de supervivientes identificados en la red del Yermo Capital.</p>
      <span class="cw-personnel-counter" data-cw-members-count>Consultando fichas…</span>
    </div>
    <div class="cw-personnel-stamp" aria-hidden="true"></div>
  </header>

  <section class="cw-personnel-controls cw-frame" aria-label="Buscar y ordenar supervivientes">
    <div class="cw-personnel-controls-intro">
      <span class="cw-kicker">Terminal de registro</span>
      <h2>Localizar superviviente</h2>
    </div>
    <form class="cw-personnel-native-sort" action="{S_MODE_ACTION}" method="get">
      <label>{L_USER_SELECT}
        <input type="text" class="inputbox tiny" name="username" maxlength="25" value="{L_USER_SELECT_VALUE}" placeholder="Nombre del usuario" />
      </label>
      <label>{L_SELECT_SORT_METHOD}
        {S_MODE_SELECT}
      </label>
      <label>{L_ORDER}
        {S_ORDER_SELECT}
      </label>
      {S_HIDDEN_SID}
      <input class="cw-personnel-submit button2" type="submit" name="submit" value="{L_SUBMIT}" />
    </form>
    <div class="cw-personnel-local">
      <label for="cw-member-page-filter">Filtrar fichas de esta página</label>
      <input id="cw-member-page-filter" type="search" placeholder="Nombre, grupo o intereses…" autocomplete="off" />
      <button type="button" data-cw-member-filter-clear>Limpiar filtro</button>
      <small data-cw-member-filter-status aria-live="polite"></small>
    </div>
  </section>

  <section class="cw-personnel-manifest" aria-labelledby="cw-personnel-title">
    <div class="cw-personnel-titlebar cw-frame">
      <span class="cw-kicker">Censo / Registro operativo</span>
      <h2 id="cw-personnel-title">Fichas de personal</h2>
      <p>Estos registros se actualizan con los miembros visibles de Foroactivo.</p>
    </div>
    <div class="cw-member-grid" id="cw-personnel-grid">
      <!-- BEGIN memberrow -->
      <article class="cw-member-card cw-frame" data-cw-personnel-card>
        <div class="cw-member-signal"><span>Registro Nº {memberrow.ROW_NUMBER}</span><i aria-hidden="true"></i></div>
        <div class="cw-member-portrait">
          <a href="{memberrow.U_VIEWPROFILE}" class="cw-member-avatar" aria-label="Abrir perfil">
            {memberrow.AVATAR_IMG}
          </a>
        </div>
        <div class="cw-member-identity">
          <span class="cw-kicker">Identificación del Yermo</span>
          <a href="{memberrow.U_VIEWPROFILE}" class="cw-member-name">{memberrow.USERNAME}</a>
          <div class="cw-member-faction">
            <!-- BEGIN switch_td_group -->
            {memberrow.GROUPS}
            <!-- END switch_td_group -->
          </div>
        </div>
        <dl class="cw-member-info">
          <div><dt>Intereses</dt><dd>{memberrow.INTERESTS}</dd></div>
          <div><dt>Mensajes</dt><dd>{memberrow.POSTS}</dd></div>
          <div><dt>Registro</dt><dd>{memberrow.JOINED}</dd></div>
          <div><dt>Última señal</dt><dd>{memberrow.LASTVISIT}</dd></div>
        </dl>
        <footer class="cw-member-actions">
          <a href="{memberrow.U_VIEWPROFILE}" data-cw-member-action="profile"><span>Expediente</span></a>
          <span class="cw-member-native-pm" title="Mensaje privado">{memberrow.PM_IMG}</span>
          <span class="cw-member-native-www" title="Sitio web">{memberrow.WWW_IMG}</span>
          <a href="{memberrow.U_VIEWPROFILE}" data-cw-member-action="inventory"><span>Ficha RPG</span></a>
        </footer>
      </article>
      <!-- END memberrow -->
      <!-- BEGIN switch_no_user -->
      <div class="cw-member-no-results cw-frame">{switch_no_user.L_NO_USER}</div>
      <!-- END switch_no_user -->
    </div>
    <p class="cw-member-filter-empty cw-frame" data-cw-member-filter-empty hidden>No hay fichas que coincidan con el filtro de esta página.</p>
  </section>
  <nav class="cw-personnel-pagination" aria-label="Páginas del directorio">
    <!-- BEGIN switch_pagination -->
    {PAGINATION}
    <!-- END switch_pagination -->
  </nav>
</div>
