<!-- CAPITAL WASTELANDS / PROFILE_VIEW_BODY / ModernBB v0.5
     All default ModernBB edit, RPG, contacts and moderator blocks remain below. -->
<div id="cw-profile-root" class="cw-profile cw-personnel-profile">
  <header class="cw-personnel-head cw-profile-cover cw-frame">
    <div class="cw-profile-cover-media">{AVATAR_IMG}</div>
    <div class="cw-profile-cover-copy">
      <span class="cw-kicker">Registro de identidad / Yermo Capital</span>
      <h1>{USERNAME}</h1>
      <p class="cw-profile-cover-rank">{POSTER_RANK}</p>
      <div class="cw-profile-cover-line">
        <span>Expediente civil activo</span>
        <span>Archivo Nº {USER_ID}</span>
      </div>
      <nav class="cw-profile-tabs" aria-label="Secciones del expediente">
        <a href="#cw-profile-records">Identidad</a>
        <a href="#cw-profile-special">S.P.E.C.I.A.L.</a>
        <a href="#cw-profile-equipment">Equipo</a>
        <a href="#cw-profile-contacts">Contacto</a>
        <a href="#cw-profile-rpg">Ficha RPG</a>
      </nav>
    </div>
    <div class="cw-profile-cover-seal" aria-hidden="true"></div>
  </header>
<h1 class="page-title cw-native-profile-title">{L_VIEWING_PROFILE}</h1>

<div id="cw-profile-records" class="panel bg1 cw-profile-record-panel">
	<div class="column1">
		<div class="h3">{L_USER_PRESENCE}</div>
		<dl class="left-box details" style="width: 80%;">
			<dt>{L_AVATAR_IMG}</dt><dd>{AVATAR_IMG}</dd>
		</dl>
		<dl class="left-box details" style="width: 80%;">
			<dt>{L_RANK}:</dt><dd><strong>{POSTER_RANK}</strong></dd>
			<!-- BEGIN switch_show_status -->
			<dt>{L_STATUT}:</dt><dd><strong>{USER_ONLINE}</strong></dd>
			<!-- END switch_show_status -->
		</dl>
		<!-- BEGIN switch_allow_friendsfoes -->
		<dl class="left-box details" style="width: 80%;margin-top:10px;margin-bottom:10px">
			<dt>{L_FRIENDS_AND_FOES}:</dt><dd><strong>{FRIENDSFOES}</strong></dd>
		</dl>
		<!-- END switch_allow_friendsfoes -->
		<!-- BEGIN switch_auth_user -->
		<dl class="left-box details" style="width: 80%;margin-top:10px;margin-bottom:10px">
			<dt>{L_ADMINISTRATE_USER}:</dt><dd><strong>{ADMINISTRATE_USER}{BAN_USER}</strong></dd>
		</dl>
		<!-- END switch_auth_user -->
	</div>
	<div class="column2">
		<div class="h3">{L_PROFILE}</div>
		<!-- BEGIN profile_field -->
		<dl id="field_id{profile_field.ID}" class="left-box details" style="width: 80%;">
			<dt>{profile_field.LABEL}</dt> <dd>{profile_field.CONTENT}<!-- BEGIN profil_type_user_posts --> [{POST_PERCENT_STATS} / {POST_DAY_STATS}]
				<br /><span style="margin-left: 10px;"><a rel="nofollow" href="/st/{PUSERNAME}">{L_SEARCH_USER_POSTS} :</a></span>
				<br /><span style="margin-left: 15px;">- <a rel="nofollow" href="/sta/{PUSERNAME}">{L_TOPICS}</a></span>
				<br /><span style="margin-left: 15px;">- <a rel="nofollow" href="/spa/{PUSERNAME}">{L_POSTS}</a></span><!-- END profil_type_user_posts --></dd>
		</dl>
		<!-- END profile_field -->
	</div>
</div>

<div id="cw-profile-contacts" class="panel bg2 cw-profile-contact-panel">
	<div class="column1">
	<form action="{S_PROFILE_ACTION}" method="post" name="post">
		<div class="h3">{L_CONTACT} {USERNAME}</div>
		<!-- BEGIN contact_field -->
		<dl id="field_id{contact_field.ID}" class="left-box details" style="width: 80%;">
			<dt>{contact_field.LABEL}</dt> <dd>{contact_field.CONTENT}</dd>
		</dl>
		<!-- END contact_field -->

		<!-- BEGIN switch_admin_user_comment_active -->
		<dl class="details">
			<dt>{L_COMMENTS} :<br /><span class="italic">{L_MODS_AND_ADMINS}</span></dt>
			<dd><textarea class="inputbox" name="admin_user_comment_text" rows="8" cols="30">{ADMIN_USER_COMMENT}</textarea></dd>
		</dl>
		<fieldset class="submit-buttons">
			<input type="hidden" value="update_admin_user_comment" name="mode" />
			<input type="hidden" value="{USER_ID}" name="userid" />
			<input type="submit" class="button2" name="user_comment_maj" value="{L_UPDATE}" />
		</fieldset>
		<!-- END switch_admin_user_comment_active -->
	</form>
	</div>

	<div class="column2">
		<div class="h3">{L_STATS}</div>
		<dl class="left-box details" style="width: 80%;"><dt>{L_LAST_VISITED}:&nbsp;</dt> <dd>{LAST_VISIT_TIME}</dd></dl>
		<!-- BEGIN switch_dhow_mp -->
		<dl class="left-box details" style="width: 80%;"><dt>{L_PRIVATE_MSG}:&nbsp;</dt> <dd>{PRIVATE_MSG}</dd></dl>
		<!-- END switch_dhow_mp -->
	</div>
</div>

<!-- BEGIN switch_rpg -->
<h2 id="cw-profile-rpg" class="page-title cw-profile-section-title">{L_VIEWING_RPG}</h2>
<div class="panel bg1">

	<p style="text-align: center;">{RPG_IMAGE}</p>
	<hr />

	<!-- BEGIN rpg_fields_left -->
	<div class="column1">
		<dl class="details">
			<dt>{switch_rpg.rpg_fields_left.F_NAME} :</dt>
			<dd>{switch_rpg.rpg_fields_left.F_VALUE_NEW}</dd>
		</dl>
	</div>
	<!-- END rpg_fields_left -->

	<!-- BEGIN rpg_fields -->
	<div class="column2">
		<dl class="details">
			<dt>{switch_rpg.rpg_fields.F_NAME} :</dt>
			<dd>{switch_rpg.rpg_fields.F_VALUE_NEW}</dd>
		</dl>
	</div>
	<!-- END rpg_fields -->
	<div class="clear"></div>
	<fieldset class="submit-buttons">
		{U_ADMIN_RPG_NEW}
	</fieldset>
</div>
<!-- END switch_rpg -->

  <section class="cw-profile-extras" aria-label="Ficha de superviviente">
    <section class="cw-profile-special-panel cw-frame" id="cw-profile-special">
      <div class="cw-profile-section-heading">
        <span class="cw-kicker">Terminal Pip-Boy / Archivo de capacidades</span>
        <h2>Registro S.P.E.C.I.A.L.</h2>
        <p>Los valores se recuperan de los campos habilitados para este personaje.</p>
      </div>
      <div class="cw-special-grid cw-profile-special-grid">
        <div class="cw-special-cell" data-cw-special="fuerza"><span>Fuerza</span><strong>—</strong></div>
        <div class="cw-special-cell" data-cw-special="percepcion"><span>Percepción</span><strong>—</strong></div>
        <div class="cw-special-cell" data-cw-special="resistencia"><span>Resistencia</span><strong>—</strong></div>
        <div class="cw-special-cell" data-cw-special="carisma"><span>Carisma</span><strong>—</strong></div>
        <div class="cw-special-cell" data-cw-special="inteligencia"><span>Inteligencia</span><strong>—</strong></div>
        <div class="cw-special-cell" data-cw-special="agilidad"><span>Agilidad</span><strong>—</strong></div>
        <div class="cw-special-cell" data-cw-special="suerte"><span>Suerte</span><strong>—</strong></div>
      </div>
    </section>

    <section class="cw-profile-equipment cw-frame" id="cw-profile-equipment">
      <div class="cw-profile-section-heading">
        <span class="cw-kicker">Terminal de suministros / Inventario declarado</span>
        <h2>Equipamiento del Yermo</h2>
        <p>Los objetos se mostrarán según los campos RPG disponibles. Los espacios vacíos permanecen sin asignación.</p>
      </div>
      <div class="cw-equipment-grid">
        <div class="cw-slot" data-cw-slot="arma"><strong>Arma</strong><small>Sin registro</small></div>
        <div class="cw-slot" data-cw-slot="armadura"><strong>Armadura</strong><small>Sin registro</small></div>
        <div class="cw-slot" data-cw-slot="accesorio"><strong>Accesorio</strong><small>Sin registro</small></div>
        <div class="cw-slot" data-cw-slot="consumible"><strong>Consumible</strong><small>Sin registro</small></div>
        <button class="cw-slot is-action" type="button" data-cw-slot="mochila" data-cw-open-inventory="mochila"><strong>Mochila</strong><small>Abrir objetos</small></button>
      </div>
      <div class="cw-profile-medals">
        <h3>Reconocimientos</h3>
        <div class="cw-achievement-preview" data-cw-achievement-preview>
          <p class="cw-empty-note">Sin logros registrados.</p>
        </div>
        <button type="button" class="cw-profile-inventory-open" data-cw-open-inventory="logros">Ver medallero</button>
      </div>
    </section>
  </section>

  <div class="cw-inventory-modal" data-cw-inventory-modal aria-hidden="true" style="display:none">
    <div class="cw-inventory-dialog cw-frame" role="dialog" aria-modal="true" aria-labelledby="cw-inventory-dialog-title">
      <header>
        <div>
          <span class="cw-kicker">Inventario / Terminal de consulta</span>
          <h2 id="cw-inventory-dialog-title" data-cw-inventory-title>Mochila</h2>
        </div>
        <button type="button" data-cw-inventory-close aria-label="Cerrar ventana">×</button>
      </header>
      <div class="cw-inventory-grid" data-cw-inventory-grid></div>
      <p class="cw-inventory-empty" data-cw-inventory-empty>No hay objetos declarados en este expediente.</p>
    </div>
  </div>
</div>
<!-- Preservamos íntegramente el editor AJAX de campos de Foroactivo. -->

<script src="{JQUERY_ROOT}json/jquery.json-1.3.min.js" type="text/javascript"></script>
<script type="text/javascript">
//<![CDATA[
	$(document).ready(function(){
		$('[id^=field_id]').each(function(){
			if ( $(this).find('.field_editable').is('span, div') )
			{
				$(this).hover(function()
				{
					if( $(this).find('.field_editable.invisible').is('span, div') )
					{
						$(this).find('.field_editable').prev().addClass('ajax-profil_hover').parent().addClass('ajax-profil_parent').append('<div class="ajax-profil_edit"><img src="{AJAX_EDIT_IMG}" /></div>');
						$(this).find('.ajax-profil_edit').attr({
								alt: "{L_FIELD_EDIT_VALUE}",
								title: "{L_FIELD_EDIT_VALUE}"
							}).click(function(){
							$(this).prev().prev().removeClass('ajax-profil_hover').addClass('invisible').next().removeClass('invisible').append('<img src="{AJAX_VALID_IMG}" class="ajax-profil_valid" />').find('input,select');
							$(this).prev().find('.ajax-profil_valid').attr({
								alt: "{L_VALIDATE}",
								title: "{L_VALIDATE}"
							}).click(function(){
								var content = new Array();
								$(this).parent().find('[name]').each(function(){
									var type_special = $(this).is('input[type=radio],input[type=checkbox]');
									if ( (type_special && $(this).is(':checked')) || !type_special )
									{
										content.push(new Array($(this).attr('name'), $(this).attr('value')));
									}
								});
								var id_name = $(this).parents('[id^=field_id]').attr('id');
								var id = id_name.substring(8, id_name.length);
								$.post(
									"{U_AJAX_PROFILE}",
									{id:id,user:"{CUR_USER_ID}",active:"{CUR_USER_ACTIVE}",content:$.toJSON(content),tid:"{TID}"},
									function(data){
										$.each(data, function(i, item){
											$('[id=field_id' + i + ']').find('.field_uneditable').html(item).end().find('.ajax-profil_valid').remove().end().find('.field_editable').addClass('invisible').end().find('.field_uneditable').removeClass('invisible');
										});
									},
									"json"
								);
							});
							$(this).remove();
						});
					}
				},function()
				{
					if( $(this).find('.field_editable.invisible').is('span, div') )
					{
						$(this).find('.field_editable').prev().removeClass('ajax-profil_hover');
						$(this).find('.ajax-profil_edit').remove();
					}
				});
			}
		});
	});
//]]>
</script>