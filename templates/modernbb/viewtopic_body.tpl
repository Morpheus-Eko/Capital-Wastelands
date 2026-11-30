<!-- Capital Wastelands / viewtopic_body / ModernBB v0.4.
     Retains native post variables, permissions, attachments, RPG fields. -->
<!-- BEGIN switch_plus_menu -->
<script type="text/javascript">
var multiquote_img_off = '{JS_MULTIQUOTE_IMG_OFF}', multiquote_img_on = '{JS_MULTIQUOTE_IMG_ON}';
</script>
<!-- END switch_plus_menu -->
<script type="text/javascript">
var hiddenMsgLabel = { visible:'{JS_HIDE_HIDDEN_MESSAGE}', hidden:'{JS_SHOW_HIDDEN_MESSAGE}' };
showHiddenMessage = function(id) {
  try {
    var regId = parseInt(id, 10);
    if (isNaN(regId)) regId = 0;
    if (regId > 0) $('.post--' + id).toggle(0, function() {
      $('#hidden-title--' + id).html($(this).is(':visible') ? hiddenMsgLabel.visible : hiddenMsgLabel.hidden);
    });
  } catch(e) {}
  return false;
};
</script>

<div id="cw-viewtopic-root" class="cw-viewtopic">
  <header class="cw-topic-banner cw-frame">
    <span class="cw-kicker">Expediente de transmisión / Acceso autorizado</span>
    <h1><a href="{TOPIC_URL}">{TOPIC_TITLE}</a></h1>
    {POSTERS_LIST}
    <div class="cw-topic-path"><a href="{U_INDEX}">{L_INDEX}</a> {NAV_CAT_DESC}</div>
    <div class="cw-topic-actions">
      <!-- BEGIN switch_user_authpost -->
      <a href="{U_POST_NEW_TOPIC}" rel="nofollow" {S_POST_NEW_TOPIC} title="{T_POST_NEW_TOPIC}" class="button1">{L_POST_NEW_TOPIC}</a>
      <!-- END switch_user_authpost -->
      <!-- BEGIN switch_user_authreply -->
      <a href="{U_POST_REPLY_TOPIC}" {S_POST_REPLY_TOPIC} title="{T_POST_REPLY_TOPIC}" class="button1">{L_POST_REPLY_TOPIC}</a>
      <!-- END switch_user_authreply -->
      <!-- BEGIN switch_user_authnoreply -->
      <a href="{U_LOGIN_REPLY_TOPIC}" title="{T_LOGIN_REPLY_TOPIC}" class="button1">{L_LOGIN_REPLY_TOPIC}</a>
      <!-- END switch_user_authnoreply -->
    </div>
  </header>

  <!-- BEGIN topicpagination -->
  <div class="cw-topic-actions"><div class="pagination">{PAGINATION}</div></div>
  <!-- END topicpagination -->

  {POLL_DISPLAY}

  <section class="cw-post-list" aria-label="Mensajes del tema">
    <!-- BEGIN postrow -->
      <!-- BEGIN hidden -->
      <article class="cw-post cw-frame {postrow.hidden.ROW_COUNT}">
        <p>{postrow.hidden.MESSAGE}</p>
      </article>
      <!-- END hidden -->

      <!-- BEGIN displayed -->
      <article id="p{postrow.displayed.U_POST_ID}" class="cw-post cw-frame post--{postrow.displayed.U_POST_ID} {postrow.displayed.ROW_COUNT}{postrow.displayed.ONLINE_IMG_NEW} {postrow.displayed.GROUP}" {postrow.displayed.THANK_BGCOLOR} style="{postrow.displayed.DISPLAYABLE_STATE}">
        <a id="{postrow.displayed.U_POST_ID}"></a>
        <div class="cw-post-body">
          <header class="cw-post-head">
            <h2 class="cw-post-subject">
              {postrow.displayed.ICON}
              <a href="{postrow.displayed.POST_URL}">{postrow.displayed.POST_SUBJECT}</a>
            </h2>
            <div class="cw-post-meta-row">
              <div class="cw-post-date">{postrow.displayed.POST_DATE_NEW}</div>
              <ul class="cw-post-actions" aria-label="Acciones del mensaje">
                <li><a href="{postrow.displayed.QUOTE_URL}" title="Citar este mensaje"><span class="cw-action-key"><span>CIT</span></span></a></li>
                <li><span class="cw-native-multiquote" onclick="{postrow.displayed.MULTIQUOTE_URL}" id="post_mq{TOPIC_ID}_{postrow.displayed.U_POST_ID}" role="button" tabindex="0" title="Multicitar mensaje" aria-label="Multicitar mensaje">+ CIT</span></li>
                <li><a href="{postrow.displayed.EDIT_URL}" title="Editar mensaje"><span class="cw-action-key"><span>EDT</span></span></a></li>
                <li><a href="{postrow.displayed.DELETE_URL}" title="Eliminar mensaje"><span class="cw-action-key"><span>DEL</span></span></a></li>
                <li><a href="{postrow.displayed.THANK_URL}" title="Agradecer mensaje"><span class="cw-action-key"><span>GRX</span></span></a></li>
                <li><a href="{postrow.displayed.IP_URL}" title="Información IP" class="cw-moderation-only"><span class="cw-action-key"><span>IP</span></span></a></li>
                <li class="cw-native-report" title="Reportar mensaje">{postrow.displayed.REPORT_IMG}</li>
              </ul>
            </div>
          </header>

          <div class="cw-native-votes">
            <!-- BEGIN switch_vote_active -->
            <div class="vote">
              <!-- BEGIN switch_vote -->
              <a href="{postrow.displayed.switch_vote_active.switch_vote.U_VOTE_PLUS}" class="cw-vote-plus" title="Voto positivo" aria-label="Voto positivo">+</a>
              <!-- END switch_vote -->
              <!-- BEGIN switch_vote -->
              <a href="{postrow.displayed.switch_vote_active.switch_vote.U_VOTE_MINUS}" class="cw-vote-minus" title="Voto negativo" aria-label="Voto negativo">−</a>
              <!-- END switch_vote -->
              <!-- BEGIN switch_bar -->
              <div class="vote-bar" title="{postrow.displayed.switch_vote_active.L_VOTE_TITLE}">
                <div class="vote-bar-desc">{postrow.displayed.switch_vote_active.L_VOTE_TITLE}</div>
                <div class="vote-bars">
                  <!-- BEGIN switch_vote_plus -->
                  <div class="vote-bar-plus" style="width:{postrow.displayed.switch_vote_active.switch_bar.switch_vote_plus.HEIGHT_PLUS}px;"></div>
                  <!-- END switch_vote_plus -->
                  <!-- BEGIN switch_vote_minus -->
                  <div class="vote-bar-minus" style="width:{postrow.displayed.switch_vote_active.switch_bar.switch_vote_minus.HEIGHT_MINUS}px;"></div>
                  <!-- END switch_vote_minus -->
                </div>
              </div>
              <!-- END switch_bar -->
              <!-- BEGIN switch_no_bar -->
              <div title="{postrow.displayed.switch_vote_active.L_VOTE_TITLE}" class="vote-bar-empty"></div>
              <!-- END switch_no_bar -->
            </div>
            <!-- END switch_vote_active -->
          </div>
          <div class="cw-post-content content">
            {postrow.displayed.MESSAGE}
            <!-- BEGIN switch_attachments -->
            <dl class="attachbox">
              <dt>{postrow.displayed.switch_attachments.L_ATTACHMENTS}</dt>
              <dd class="attachments">
                <!-- BEGIN switch_post_attachments -->
                <dl class="file">
                  <dt><img src="{postrow.displayed.switch_attachments.switch_post_attachments.U_IMG}" alt=""></dt>
                  <dd>
                    <!-- BEGIN switch_dl_att -->
                    <a class="postlink" href="{postrow.displayed.switch_attachments.switch_post_attachments.switch_dl_att.U_ATTACHMENT}">{postrow.displayed.switch_attachments.switch_post_attachments.switch_dl_att.ATTACHMENT}</a>
                    {postrow.displayed.switch_attachments.switch_post_attachments.switch_dl_att.ATTACHMENT_DEL}
                    <!-- END switch_dl_att -->
                    <!-- BEGIN switch_no_dl_att -->
                    {postrow.displayed.switch_attachments.switch_post_attachments.switch_no_dl_att.ATTACHMENT}
                    {postrow.displayed.switch_attachments.switch_post_attachments.switch_no_dl_att.ATTACHMENT_DEL}
                    <!-- END switch_no_dl_att -->
                    <!-- BEGIN switch_no_comment -->
                    <em>{postrow.displayed.switch_attachments.switch_post_attachments.switch_no_comment.ATTACHMENT_COMMENT}</em>
                    <!-- END switch_no_comment -->
                    ({postrow.displayed.switch_attachments.switch_post_attachments.FILE_SIZE}) {postrow.displayed.switch_attachments.switch_post_attachments.NB_DL}
                  </dd>
                </dl>
                <!-- END switch_post_attachments -->
              </dd>
            </dl>
            <!-- END switch_attachments -->
          </div>

          <div class="edited-message">{postrow.displayed.EDITED_MESSAGE}</div>
          <!-- BEGIN switch_signature -->
          <div class="signature_div" id="sig{postrow.displayed.U_POST_ID}">{postrow.displayed.SIGNATURE_NEW}</div>
          <!-- END switch_signature -->
        </div>

        <aside class="cw-post-profile cw-frame" id="profile{postrow.displayed.U_POST_ID}" data-cw-post-profile>
          <div class="cw-post-profile-card">
            <section class="cw-post-face cw-post-face-front">
              <div class="cw-post-avatar">{postrow.displayed.POSTER_AVATAR}</div>
              <div class="cw-post-name">{postrow.displayed.POSTER_NAME}</div>
              <div class="cw-post-rank">{postrow.displayed.POSTER_RANK_NEW}{postrow.displayed.RANK_IMAGE}</div>
              <div class="cw-post-contact">
                {postrow.displayed.PROFILE_IMG}{postrow.displayed.PM_IMG}{postrow.displayed.EMAIL_IMG}
                <!-- BEGIN contact_field -->
                {postrow.displayed.contact_field.CONTENT}
                <!-- END contact_field -->
              </div>
              <button type="button" class="cw-profile-switch" data-cw-post-flip title="Abrir ficha Pip-Boy">
                <span>PB</span>
              </button>
            </section>

            <section class="cw-post-face cw-post-face-back" aria-hidden="true">
              <header class="cw-post-data-head">
                <span class="cw-kicker">Ficha de superviviente</span>
                <button type="button" class="cw-profile-switch" data-cw-post-flip title="Volver al retrato"><span>IMG</span></button>
              </header>
              <div class="cw-post-identity">
                <div><span>Clase</span><strong data-cw-stat="clase">-</strong></div>
                <div><span>Afiliación</span><strong data-cw-stat="afiliacion">-</strong></div>
              </div>
              <div class="cw-post-counters">
                <div><strong data-cw-stat="mensajes">-</strong><span>Mensajes</span></div>
                <div><strong data-cw-stat="tapas">-</strong><span>Tapas</span></div>
              </div>
              <div class="cw-post-special" aria-label="Estadísticas SPECIAL">
                <div><b data-cw-stat="fuerza">-</b><span>F</span></div>
                <div><b data-cw-stat="percepcion">-</b><span>P</span></div>
                <div><b data-cw-stat="resistencia">-</b><span>R</span></div>
                <div><b data-cw-stat="carisma">-</b><span>C</span></div>
                <div><b data-cw-stat="inteligencia">-</b><span>I</span></div>
                <div><b data-cw-stat="agilidad">-</b><span>A</span></div>
                <div><b data-cw-stat="suerte">-</b><span>S</span></div>
              </div>
              <div class="cw-post-rpg-link">{postrow.displayed.POSTER_RPG}</div>
              <div class="cw-post-awards" {postrow.displayed.AWARDS_SHOW}>{postrow.displayed.AWARDS}</div>
            </section>
          </div>
          <div class="cw-post-field-source" data-cw-post-fields hidden>
            <div data-cw-field-row><span data-cw-field-label>Mensajes</span><span data-cw-field-value>{postrow.displayed.POSTER_POSTS}</span></div>
            <!-- BEGIN profile_field -->
            <div data-cw-field-row>
              <span data-cw-field-label>{postrow.displayed.profile_field.LABEL}</span>
              <span data-cw-field-value>{postrow.displayed.profile_field.CONTENT}</span>
            </div>
            <!-- END profile_field -->
          </div>
        </aside>
      </article>
      <!-- BEGIN first_post_br --><hr id="first-post-br"><!-- END first_post_br -->
      <!-- END displayed -->
    <!-- END postrow -->
  </section>

  <!-- BEGIN switch_user_logged_in -->
  <a name="quickreply"></a>
  <section class="cw-quick-reply cw-frame">
    <span class="cw-kicker">Consola de respuesta</span>
    {QUICK_REPLY_FORM}
  </section>
  <!-- END switch_user_logged_in -->

  <!-- BEGIN topicpagination -->
  <div class="cw-topic-pager"><span class="cw-kicker">Páginas del expediente</span><div class="pagination">{PAGINATION}</div></div>
  <!-- END topicpagination -->
  
  <section class="cw-topic-admin" aria-label="Herramientas del tema">
    <div>{S_WATCH_TOPIC}</div>
    <!-- BEGIN viewtopic_bottom -->
    <form method="get" action="{S_FORM_MOD_ACTION}" name="cw-moderation">
      <input type="hidden" name="t" value="{TOPIC_ID}" />
      <input type="hidden" name="{SECURE_ID_NAME}" value="{SECURE_ID_VALUE}" />
      <label>{L_MOD_TOOLS}</label>
      {S_SELECT_MOD}
      <input class="button2" type="submit" value="{L_GO}" />
    </form>
    <div>{S_TOPIC_ADMIN}</div>
    <!-- END viewtopic_bottom -->
  </section>
  <!-- BEGIN show_permissions -->
  <section class="cw-topic-rules">
    <span class="cw-kicker">{L_TABS_PERMISSIONS}</span>
    {S_AUTH_LIST}
  </section>
  <!-- END show_permissions -->
</div>

<!-- BEGIN switch_image_resize -->
<script type="text/javascript">
$(resize_images({ 'selector' : '.cw-post-content', 'max_width' : {switch_image_resize.IMG_RESIZE_WIDTH}, 'max_height' : {switch_image_resize.IMG_RESIZE_HEIGHT} }));
</script>
<!-- END switch_image_resize -->