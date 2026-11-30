<!-- CAPITAL WASTELANDS / privmsgs_body / ModernBB v0.6
     Native folders, filtering, checkbox marking, paging, bulk actions preserved. -->
<div id="cw-pm-root" class="cw-pm cw-dispatch-page" data-cw-dispatch="inbox">
  <header class="cw-dispatch-hero cw-frame">
    <div class="cw-dispatch-heading">
      <span class="cw-kicker">Comunicaciones privadas / Yermo Capital</span>
      <h1>Terminal de transmisiones</h1>
      <p>Correspondencia y comunicaciones de la red de supervivientes.</p>
      <div class="cw-dispatch-meta">
        <span class="cw-dispatch-signal"><i aria-hidden="true"></i> Señal personal</span>
        <span data-cw-message-count>Consultando bandeja…</span>
      </div>
    </div>
    <div class="cw-dispatch-hero-icon" aria-hidden="true"></div>
    <a class="cw-dispatch-new button1" href="/privmsg?mode=post"><span aria-hidden="true">+</span> Redactar transmisión</a>
  </header>

  <nav class="cw-dispatch-folders cw-frame" aria-label="Carpetas de mensajes privados">
    <ul id="privmsgs-menu">
      <li><i class="ion-archive" aria-hidden="true"></i>{INBOX}<div class="active"></div></li>
      <li><i class="ion-paper-airplane" aria-hidden="true"></i>{SENTBOX}<div class="active"></div></li>
      <li><i class="ion-share" aria-hidden="true"></i>{OUTBOX}<div class="active"></div></li>
      <li><i class="ion-bookmark" aria-hidden="true"></i>{SAVEBOX}<div class="active"></div></li>
    </ul>
  </nav>

  <form action="{S_PRIVMSGS_ACTION}" method="post" name="privmsg_list" class="cw-dispatch-form">
    <div class="cw-dispatch-toolbar cw-frame">
      <!-- BEGIN switch_box_size_notice -->
      <p class="cw-dispatch-capacity">{BOX_SIZE_STATUS}</p>
      <!-- END switch_box_size_notice -->
      <div class="cw-dispatch-toolbox">
        <label for="cw-dispatch-days">{L_DISPLAY_MESSAGES}</label>
        <select id="cw-dispatch-days" name="msgdays">{S_SELECT_MSG_DAYS}</select>
        <input class="button2" type="submit" name="submit_msgdays" value="{L_GO}" />
      </div>
      <div class="cw-dispatch-filter">
        <label for="cw-dispatch-filter-input">Filtrar mensajes de esta página</label>
        <input id="cw-dispatch-filter-input" type="search" autocomplete="off" placeholder="Asunto, remitente o fecha…" />
        <button type="button" data-cw-dispatch-clear>Limpiar</button>
        <small data-cw-dispatch-status aria-live="polite"></small>
      </div>
    </div>

    <section class="cw-dispatch-list cw-frame" aria-label="Mensajes privados">
      <header class="cw-dispatch-list-head">
        <div>
          <span class="cw-kicker">Archivo de correspondencia</span>
          <h2>Mensajes registrados</h2>
        </div>
        <span class="cw-dispatch-head-right">{L_MARK}</span>
      </header>
      <ul class="topiclist pmlist cw-dispatch-rows bg_none">
        <!-- BEGIN listrow -->
        <li class="cw-dispatch-row row {listrow.ROW_CLASS}" data-cw-dispatch-row>
          <div class="cw-dispatch-status-icon" aria-hidden="true">{listrow.PRIVMSG_ICON}</div>
          <div class="cw-dispatch-native-icon" style="background-image:url({listrow.PRIVMSG_FOLDER_IMG})" aria-hidden="true"></div>
          <div class="cw-dispatch-row-body">
            <span class="cw-kicker">Transmisión personal</span>
            <h3><a href="{listrow.U_READ}" class="topictitle">{listrow.SUBJECT}</a></h3>
            <div class="cw-dispatch-details">{listrow.FROM} <span aria-hidden="true">·</span> {listrow.DATE}</div>
          </div>
          <label class="cw-dispatch-select">
            <span class="cw-sr-only">{L_MARK}</span>
            <input type="checkbox" name="mark[]2" value="{listrow.S_MARK_ID}" />
          </label>
        </li>
        <!-- END listrow -->
        <!-- BEGIN switch_no_messages -->
        <li class="cw-dispatch-empty">{L_NO_MESSAGES}</li>
        <!-- END switch_no_messages -->
      </ul>
      <p class="cw-dispatch-filter-empty" data-cw-dispatch-empty hidden>No hay transmisiones que coincidan con el filtro de esta página.</p>
    </section>

    <div class="cw-dispatch-pagination">{PAGINATION} {PAGE_NUMBER}</div>

    <footer class="cw-dispatch-actions cw-frame">
      <div class="cw-dispatch-select-tools">
        <a href="javascript:select_switch_privmsg(true);">{L_MARK_ALL}</a>
        <a href="javascript:select_switch_privmsg(false);">{L_UNMARK_ALL}</a>
      </div>
      <div class="cw-dispatch-bulk-actions">
        {S_HIDDEN_FIELDS}
        <!-- BEGIN switch_save -->
        <input class="button1" type="submit" name="save" value="{L_SAVE_MARKED}" />
        <!-- END switch_save -->
        <!-- BEGIN switch_move_profile -->
        <input class="button1" type="submit" name="moveprofile" value="{L_MOVE_PROFILE_MARKED}" />
        <!-- END switch_move_profile -->
        <input class="button2" type="submit" name="delete" value="{L_DELETE_MARKED}" />
        <input class="button2" type="submit" name="deleteall" value="{L_DELETE_ALL}" />
      </div>
    </footer>
  </form>

  <div class="cw-dispatch-jump">{JUMPBOX}</div>
</div>