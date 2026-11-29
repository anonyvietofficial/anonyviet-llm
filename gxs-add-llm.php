<?php
/* Thêm các trang /php/llm/ vào "Additional pages" của Google XML Sitemaps (sitemap-misc.xml).
   Chạy: sudo -u admin wp eval-file gxs-add-llm.php (trong public_html). Chạy lại không bị trùng. */
if ( ! class_exists( 'GoogleSitemapGenerator' ) ) {
	require_once WP_PLUGIN_DIR . '/google-sitemap-generator/sitemap-core.php';
}
GoogleSitemapGenerator::enable();
$g = GoogleSitemapGenerator::get_instance();
$g->initate();
$pages = $g->get_pages();
$have  = array();
foreach ( $pages as $p ) {
	$have[] = $p->get_url();
}
$now = time();
foreach ( array( '', 'agents/', 'freellm/', 'uncensored/', 'faq/' ) as $s ) {
	$u = 'https://anonyviet.com/php/llm/' . $s;
	if ( in_array( $u, $have, true ) ) {
		continue;
	}
	$pages[] = new GoogleSitemapGeneratorPage( $u, '' === $s ? 0.7 : 0.6, 'weekly', $now );
}
$g->set_pages( $pages );
$g->save_pages();
echo 'pages: ' . count( get_option( 'sm_cpages' ) ) . "\n";
