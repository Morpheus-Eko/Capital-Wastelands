<!-- CAPITAL WASTELANDS / privmsgs_read_body / ModernBB v0.6
     Keep native reply, quote, save, move, delete, resizing & message data. -->
<div id="cw-pm-root" class="cw-pm cw-dispatch-page cw-dispatch-reader" data-cw-dispatch="read">
  <header class="cw-dispatch-hero cw-frame">
    <div class="cw-dispatch-heading">
      <span class="cw-kicker">Terminal de correspondencia / Transmisión recuperada</span>
      <h1>{BOX_NAME} / {L_MESSAGE}</h1>
      <p>Lectura de correspondencia privada. Acceso conforme a los permisos de Foroactivo.</p>
      <div class="cw-dispatch-meta"><span class="cw-dispatch-signal"><i aria-hidden="true"></i> Mensaje abierto</span></div>
    </div>
    <div class="cw-dispatch-hero-icon" aria-hidden="true"></div>
  </header>

  <nav class="cw-dispatch-folders cw-frame" aria-label="Carpetas de mensajes privados">
    <ul id="privmsgs-menu">
      <li><i class="ion-archive" aria-hidden="true"></i>{INBOX}<div class="active"></div></li>
      <li><i class="ion-paper-airplane" aria-hidden="true"></i>{SENTBOX}<div class="active"></div></li>
      <li><i class="ion-share" aria-hidden="true"></i>{OUTBOX}<div class="active"></div></li>
      <li><i class="ion-bookmark" aria-hidden="true"></i>{SAVEBOX}<div class="active"></div></li>
    </ul>
  </nav>

  <form action="{S_PRIVMSGS_ACTION}" method="post" class="cw-dispatch-read-form">
    <article class="cw-dispatch-letter cw-frame">
      <header class="cw-dispatch-letter-head">
        <span class="cw-kicker">Correspondencia privada / Texto descifrado</span>
        <h2>{POST_SUBJECT}</h2>
        <p class="cw-dispatch-letter-meta">{L_FROM} {MESSAGE_FROM} · {L_TO} {MESSAGE_TO} · {POST_DATE}</p>
      </header>
      <div class="cw-dispatch-letter-body">
        <aside class="cw-dispatch-correspondent" aria-label="Remitente del mensaje">
          <div class="cw-dispatch-avatar">{AVATAR_FROM}</div>
          <strong>{MESSAGE_FROM}</strong>
          <!-- BEGIN switch_user_contact -->
          <div class="cw-dispatch-contact">
            {PROFILE_IMG} {PM_IMG} {EMAIL_IMG} {WWW_IMG} {AIM_IMG} {YIM_IMG} {MSN_IMG} {SKYPE_IMG}
          </div>
          <!-- END switch_user_contact -->
        </aside>
        <div class="cw-dispatch-content-wrap">
          <div class="cw-dispatch-letter-tools">
            <!-- BEGIN switch_quote -->
            {QUOTE_PM_IMG}
            <!-- END switch_quote -->
            {EDIT_PM_IMG}
          </div>
          <div class="content cw-dispatch-letter-content">
            {MESSAGE}
          </div>
        </div>
      </div>
    </article>

    <div class="cw-dispatch-actions cw-frame">
      {S_HIDDEN_FIELDS}
      <!-- BEGIN switch_save -->
      <input class="button2" type="submit" name="save" value="{L_SAVE_MSG}" />
      <!-- END switch_save -->
      <!-- BEGIN switch_move_profile -->
      <input class="button2" type="submit" name="moveprofile" value="{L_MOVE_PROFILE}" />
      <!-- END switch_move_profile -->
      <input class="button2" type="submit" name="delete" value="{L_DELETE_MSG}" />
      <!-- BEGIN switch_post_reply -->
      <a class="cw-dispatch-reply button1" href="{POST_PM_URL}">Responder transmisión</a>
      <span class="cw-native-reply">{REPLY_PM_IMG}</span>
      <!-- END switch_post_reply -->
    </div>
  </form>

  <!-- BEGIN switch_review_box -->
  <section class="cw-dispatch-review">{TOPIC_REVIEW_BOX}</section>
  <!-- END switch_review_box -->

  <div class="cw-dispatch-jump">{JUMPBOX}</div>
</div>

<!-- BEGIN switch_image_resize -->
<script type="text/javascript">
$(resize_images({ 'selector' : '.cw-dispatch-letter-content', 'max_width' : {switch_image_resize.IMG_RESIZE_WIDTH}, 'max_height' : {switch_image_resize.IMG_RESIZE_HEIGHT} }));
</script>
<!-- END switch_image_resize -->