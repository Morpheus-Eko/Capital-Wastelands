<!-- Capital Wastelands / index_box / ModernBB
     Native Forumactivo template. Install inside Display > Templates > General.
     Preserve Forumactivo template variables and BEGIN/END blocks. -->
<div class="cw-indexbox" id="cw-index-box">
  <!-- BEGIN switch_user_logged_in -->
  <nav class="cw-index-actions" aria-label="Acciones de usuario">
    <a href="{U_SEARCH_NEW}">{L_SEARCH_NEW}</a>
    <a href="{U_SEARCH_SELF}">{L_SEARCH_SELF}</a>
    <a href="{U_SEARCH_UNANSWERED}">{L_SEARCH_UNANSWERED}</a>
    <a href="{U_MARK_READ}" accesskey="m">{L_MARK_FORUMS_READ}</a>
  </nav>
  <!-- END switch_user_logged_in -->

  <!-- BEGIN catrow -->
    <!-- BEGIN tablehead -->
    <section class="cw-category cw-frame" aria-label="{catrow.tablehead.L_FORUM}">
      <header class="cw-category-header cw-screen-lines">
        <div class="cw-category-heading">
          <span class="cw-kicker">Archivo territorial / Yermo Capital</span>
          <h2>{catrow.tablehead.L_FORUM}</h2>
          <p class="cw-category-summary">Rutas, asentamientos y comunicaciones de este sector.</p>
        </div>
      </header>
      <div class="cw-category-body">
    <!-- END tablehead -->

    <!-- BEGIN forumrow -->
      <article class="cw-forum-card" data-level="{catrow.forumrow.LEVEL}">
        <a class="cw-forum-media" href="{catrow.forumrow.U_VIEWFORUM}" aria-label="Abrir {catrow.forumrow.FORUM_NAME}">
          <img src="{catrow.forumrow.FORUM_FOLDER_IMG}" alt="" loading="lazy">
        </a>
        <div class="cw-forum-main">
          <span class="cw-kicker">Frecuencia local</span>
          <h{catrow.forumrow.LEVEL} class="hierarchy">
            <a href="{catrow.forumrow.U_VIEWFORUM}" class="forumtitle">{catrow.forumrow.FORUM_NAME}</a>
          </h{catrow.forumrow.LEVEL}>
          <div class="cw-forum-desc">{catrow.forumrow.FORUM_DESC}</div>
          <div class="cw-forum-links">
            <!-- BEGIN switch_moderators_links -->
            {catrow.forumrow.switch_moderators_links.L_MODERATOR}{catrow.forumrow.switch_moderators_links.MODERATORS}
            <!-- END switch_moderators_links -->
            {catrow.forumrow.L_LINKS}{catrow.forumrow.LINKS}
            <div class="cw-subforum-links"><strong>{catrow.forumrow.L_SUBFORUM_STR}</strong> {catrow.forumrow.SUBFORUMS}</div>
          </div>
        </div>
        <footer class="cw-forum-footer">
          <div class="cw-forum-stats" aria-label="Actividad del foro">
            <span><strong>{catrow.forumrow.TOPICS}</strong><em>{L_TOPICS}</em></span>
            <span><strong>{catrow.forumrow.POSTS}</strong><em>{L_POSTS}</em></span>
          </div>
          <div class="cw-forum-last">
            <!-- BEGIN ads -->
            <span class="lastpost-avatar"><img src="{catrow.forumrow.ads.IMG}" alt="" loading="lazy"></span>
            <a href="{catrow.forumrow.ads.LINK}">{catrow.forumrow.ads.TITLE}</a><br>
            {catrow.forumrow.ads.DATE} {catrow.forumrow.ads.LOCATION}
            <!-- END ads -->
            <!-- BEGIN avatar -->
            <span class="lastpost-avatar">{catrow.forumrow.avatar.LAST_POST_AVATAR}</span>
            <!-- END avatar -->
            <!-- BEGIN switch_topic_title -->
            <a href="{catrow.forumrow.U_LATEST_TOPIC}" title="{catrow.forumrow.LATEST_TOPIC_TITLE}">
              {catrow.forumrow.LATEST_TOPIC_NAME}
            </a><br>
            <!-- END switch_topic_title -->
            {catrow.forumrow.USER_LAST_POST}
          </div>
        </footer>
      </article>
    <!-- END forumrow -->

    <!-- BEGIN tablefoot -->
      </div>
    </section>
    <!-- END tablefoot -->
  <!-- END catrow -->

  <!-- BEGIN switch_forum_images -->
  <section class="cw-category cw-frame" data-tone="offrol">
    <header class="cw-category-header">
      <div><span class="cw-kicker">Archivo fotográfico</span><h2>{switch_forum_images.TITLE}</h2></div>
    </header>
    <div class="container-imgs-list" id="imageList">{switch_forum_images.SCRIPTS}</div>
  </section>
  <!-- END switch_forum_images -->

  <!-- BEGIN switch_on_index -->
  <nav class="cw-index-actions" aria-label="Estadísticas y actividad">
    <a href="{U_TODAY_ACTIVE}">{L_TODAY_ACTIVE}</a>
    <a href="{U_TODAY_POSTERS}">{L_TODAY_POSTERS}</a>
    <a href="{U_OVERALL_POSTERS}">{L_OVERALL_POSTERS}</a>
    <!-- BEGIN switch_delete_cookies -->
    <a href="{switch_on_index.switch_delete_cookies.U_DELETE_COOKIES}" rel="nofollow">{switch_on_index.switch_delete_cookies.L_DELETE_COOKIES}</a>
    <!-- END switch_delete_cookies -->
  </nav>
  <!-- END switch_on_index -->
</div>