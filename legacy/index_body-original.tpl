{JAVASCRIPT}

<!-- BEGIN switch_user_login_form_header -->
<div class="panel">
  <form action="{S_LOGIN_ACTION}" method="post" name="form_login">
    <div class="user_login_form center">
      <input placeholder="{L_USERNAME}" class="inputbox fl_username" type="text" size="10" name="username" />
      <input placeholder="{L_PASSWORD}" class="inputbox fl_password" type="password" size="10" name="password" />
      <label>{L_AUTO_LOGIN}: <input class="radio" type="checkbox" name="autologin" {AUTOLOGIN_CHECKED} /></label>
      {S_HIDDEN_FIELDS}<input class="mainoption button1" type="submit" name="login" value="{L_LOGIN}" />
    </div>
  </form>
</div>
<!-- END switch_user_login_form_header -->

{CHATBOX_TOP}

<div id="cw-index-root" class="cw-index">
  <div class="cw-index-layout">
    <aside class="cw-index-left">
      <section class="cw-dock cw-frame">
        <h2 class="cw-dock-title">Accesos del Yermo</h2>
        <div class="cw-dock-controls">
          <button type="button" data-cw-dock-up title="Subir accesos">UP</button>
          <button type="button" data-cw-dock-down title="Bajar accesos">DN</button>
        </div>
        <div class="cw-dock-scroll" data-cw-dock-scroll>
          <nav class="cw-dock-links" aria-label="Accesos del Yermo">
            <a class="cw-dock-link" href="/" data-cw-target="Reglamento"><img src="https://i.pinimg.com/736x/8e/62/27/8e6227403981c52aa20a2a56880b9637.jpg" alt=""><strong>Guia del Yermo</strong></a>
            <a class="cw-dock-link" href="/" data-cw-target="Mercado"><img src="https://i.pinimg.com/736x/b4/82/fa/b482fa1f137d437621f82a92a36148af.jpg" alt=""><strong>Mercado</strong></a>
            <a class="cw-dock-link" href="/" data-cw-target="Ambientacion"><img src="https://i.pinimg.com/1200x/35/6b/fa/356bfa2ca84ca3635978ad2707d64dbc.jpg" alt=""><strong>Ambientacion</strong></a>
            <a class="cw-dock-link" href="/" data-cw-target="Cronologia"><img src="https://i.pinimg.com/1200x/c7/4e/bf/c74ebf701c2378defadf49d257cb30bb.jpg" alt=""><strong>Cronologia</strong></a>
            <a class="cw-dock-link" href="/" data-cw-target="Holocintas"><img src="https://i.pinimg.com/736x/67/09/ca/6709ca3aa8d3ccd795c577afbc1b545e.jpg" alt=""><strong>Holocintas</strong></a>
            <a class="cw-dock-link" href="/" data-cw-target="Taller y mesas de fabricacion"><img src="https://i.pinimg.com/736x/9c/b7/10/9cb710df9ad4a06e70b031009a8141ce.jpg" alt=""><strong>Taller</strong></a>
            <a class="cw-dock-link" href="/search"><img src="https://i.pinimg.com/736x/04/8f/17/048f17e7b25de9392b1af0760f7fbc44.jpg" alt=""><strong>Busquedas</strong></a>
            <a class="cw-dock-link" href="/" data-cw-target="Pide Rol"><img src="https://i.pinimg.com/736x/6c/9c/39/6c9c39f8c19e464bf5aa3eaf3c1207d5.jpg" alt=""><strong>Pide Rol</strong></a>
            <a class="cw-dock-link" href="/" data-cw-target="Zonas Inexploradas"><img src="https://i.pinimg.com/736x/f9/85/52/f98552bd1647d4dab44a2ad45f9ee93d.jpg" alt=""><strong>Amenazas</strong></a>
            <a class="cw-dock-link" href="/" data-cw-target="S.P.E.C.I.A.L"><img src="https://i.pinimg.com/736x/61/97/d2/6197d2126786253a6fa582ee7e2271e1.jpg" alt=""><strong>S.P.E.C.I.A.L.</strong></a>
            <a class="cw-dock-link" href="/" data-cw-target="Refugios"><img src="https://i.pinimg.com/736x/8d/ad/a8/8dada8a8a36ea3a9d4051f64bed0de71.jpg" alt=""><strong>Refugios</strong></a>
          </nav>
        </div>
      </section>

      <section class="cw-latest-dock cw-frame">
        <h2 class="cw-dock-title">Ultimos temas</h2>
        <ul class="cw-latest-list" data-cw-latest-side>
          <li><a href="/search?search_id=newposts">Consultar transmisiones recientes</a></li>
        </ul>
      </section>
    </aside>

    <main class="cw-index-center">
      <section class="cw-portal cw-frame" aria-labelledby="cw-portal-title">
        <h2 id="cw-portal-title" class="cw-portal-title">Terminal del Asentamiento</h2>
        <div class="cw-portal-grid">
          <section class="cw-portal-card cw-panel cw-searches">
            <span class="cw-kicker">Busquedas activas</span>
            <div class="cw-carousel-viewport" data-cw-carousel-viewport>
              <div class="cw-carousel-track" data-cw-carousel-track>
                <a class="cw-search-card" href="/" data-cw-target="Eventos y misiones" style="background-image:url('https://i.pinimg.com/1200x/67/8b/c7/678bc7485c8306b7b750900e8360f147.jpg')"><span>Mision abierta</span></a>
                <a class="cw-search-card" href="/" data-cw-target="Pide Rol" style="background-image:url('https://i.pinimg.com/736x/65/f6/d6/65f6d6ff968ac222644f22a05606942e.jpg')"><span>Se busca rol</span></a>
                <a class="cw-search-card" href="/" data-cw-target="Noticias y actualizaciones" style="background-image:url('https://i.pinimg.com/736x/e4/b7/1f/e4b71f44eb2331676dd823d9bb603a32.jpg')"><span>Boletin del Yermo</span></a>
                <a class="cw-search-card" href="/" data-cw-target="Mercado Negro" style="background-image:url('https://i.pinimg.com/736x/47/61/00/476100873c2b4d63bdfeb862a63a0d29.jpg')"><span>Mercado negro</span></a>
                <a class="cw-search-card" href="/" data-cw-target="Zonas Inexploradas" style="background-image:url('https://i.pinimg.com/736x/f9/85/52/f98552bd1647d4dab44a2ad45f9ee93d.jpg')"><span>Zona roja</span></a>
              </div>
            </div>
            <div class="cw-carousel-controls">
              <button type="button" data-cw-carousel-prev title="Anterior">&lt;</button>
              <button type="button" data-cw-carousel-next title="Siguiente">&gt;</button>
            </div>
          </section>

          <section class="cw-portal-card cw-panel">
            <span class="cw-kicker">Tips de supervivencia</span>
            <h3 class="cw-display-title">Manual de campo</h3>
            <p>No bebas de charcos que brillen, conserva Rad-X y nunca pierdas de vista la salida del tunel.</p>
          </section>

          <section class="cw-portal-card cw-panel">
            <span class="cw-kicker">Avisos y eventos</span>
            <ul class="cw-news-list">
              <li><a href="/" data-cw-target="Avisos Administrativos">Comunicados del staff</a></li>
              <li><a href="/" data-cw-target="Eventos y misiones">Misiones activas</a></li>
              <li><a href="/" data-cw-target="Noticias y actualizaciones">Actualizaciones del foro</a></li>
              <li><a href="/" data-cw-target="Buzon de la comunidad">Buzon de la comunidad</a></li>
            </ul>
          </section>

          <section class="cw-portal-card cw-panel">
            <span class="cw-kicker">Tumblr en tiempo real</span>
            <div class="cw-tumblr-slot">
              <div>Inserta aqui el bloque oficial de Tumblr cuando tengas su codigo definitivo.</div>
            </div>
          </section>

          <a class="cw-portal-card cw-panel cw-gnr-panel" href="/" data-cw-target="Galaxy News Radio">
            <span class="cw-kicker">Senal de audio</span>
            <h3>Galaxy News Radio</h3>
          </a>

        </div>
      </section>

      <div class="cw-board-anchor">
        {BOARD_INDEX}
      </div>

      <!-- BEGIN disable_viewonline -->
      <section class="cw-radar cw-frame">
        <div class="cw-radar-grid">
          <div class="cw-radar-circle" aria-hidden="true"></div>
          <div class="cw-radar-content">
            <!-- BEGIN switch_viewonline_link -->
            <span class="cw-kicker"><a href="{U_VIEWONLINE}" rel="nofollow">{L_WHO_IS_ONLINE}</a></span>
            <!-- END switch_viewonline_link -->
            <!-- BEGIN switch_viewonline_nolink -->
            <span class="cw-kicker">{L_WHO_IS_ONLINE}</span>
            <!-- END switch_viewonline_nolink -->
            <h3 class="cw-display-title">Radar de supervivientes</h3>
            <p>{TOTAL_USERS_ONLINE}<br />{RECORD_USERS}</p>
            <div class="cw-radar-panels">
              <section class="cw-radar-panel">
                <span class="cw-kicker">Ultimas conexiones</span>
                <div class="cw-radar-users">{L_CONNECTED_MEMBERS}</div>
              </section>
              <section class="cw-radar-panel">
                <span class="cw-kicker">Usuarios registrados</span>
                <div class="cw-radar-users">{LOGGED_IN_USER_LIST}</div>
              </section>
            </div>
            <p>{L_WHOSBIRTHDAY_TODAY}{L_WHOSBIRTHDAY_WEEK}</p>
            <!-- BEGIN switch_group_legend -->
            <p><strong>{LEGEND}:</strong> {GROUP_LEGEND}</p>
            <!-- END switch_group_legend -->
          </div>
        </div>
      </section>
      <!-- END disable_viewonline -->

      <section class="cw-affiliates cw-frame">
        <span class="cw-kicker">Afiliaciones</span>
        <div class="cw-affiliate-grid">
          <a href="#">Afiliado 01</a><a href="#">Afiliado 02</a><a href="#">Afiliado 03</a>
          <a href="#">Afiliado 04</a><a href="#">Afiliado 05</a><a href="#">Afiliado 06</a>
        </div>
      </section>

      <footer class="cw-credits cw-frame">
        <strong>Capital Wastelands RPG</strong> es una skin propia, inedita y autogestionada con trabajo y carino para compartir con la comunidad.<br>
        Creditos: Raven and Butterfly.
      </footer>
    </main>

    <aside class="cw-index-right">
      <section class="cw-dock cw-frame">
        <h2 class="cw-dock-title">Administracion</h2>
        <div class="cw-admin-list" data-cw-admins></div>
      </section>

      <section class="cw-user-card cw-frame" style="margin-top:14px">
        <h2 class="cw-dock-title">Operador</h2>
        <a class="cw-user-card-avatar" href="/login" data-cw-user-profile>
          <img src="https://i.pinimg.com/736x/38/79/c9/3879c9ac6f176e09e9d6d937db809821.jpg" alt="Avatar" data-cw-user-avatar>
        </a>
        <div class="cw-user-card-name" data-cw-user-name>Visitante</div>
        <span class="cw-user-card-state">Senal identificada</span>
        <div class="cw-user-card-actions">
          <a class="cw-action-key" href="/profile?mode=editprofile" title="Perfil"><span>PRF</span></a>
          <a class="cw-action-key" href="/privmsg?folder=inbox" title="Mensajes"><span>MSG</span></a>
        </div>
      </section>
    </aside>
  </div>
</div>

{CHATBOX_BOTTOM}

<!-- BEGIN switch_user_login_form_footer -->
<div class="panel">
  <form action="{S_LOGIN_ACTION}" method="post" name="form_login">
    <div class="user_login_form center">
      <input placeholder="{L_USERNAME}" class="inputbox fl_username" type="text" size="10" name="username" />
      <input placeholder="{L_PASSWORD}" class="inputbox fl_password" type="password" size="10" name="password" />
      <label>{L_AUTO_LOGIN}: <input class="radio" type="checkbox" name="autologin" {AUTOLOGIN_CHECKED} /></label>
      {S_HIDDEN_FIELDS}<input class="mainoption button1" type="submit" name="login" value="{L_LOGIN}" />
    </div>
  </form>
</div>
<!-- END switch_user_login_form_footer -->

<!-- BEGIN switch_legend -->
<ul id="picture_legend">
  <li><img src="{FORUM_NEW_IMG}" alt="{L_NEW_POSTS}" loading="lazy" />{L_NEW_POSTS}</li>
  <li><img src="{FORUM_IMG}" alt="{L_NO_NEW_POSTS}" loading="lazy" />{L_NO_NEW_POSTS}</li>
  <li><img src="{FORUM_LOCKED_IMG}" alt="{L_FORUM_LOCKED}" loading="lazy" />{L_FORUM_LOCKED}</li>
</ul>
<!-- END switch_legend -->

{AUTO_DST}