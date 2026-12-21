<?php
define('APP_NAME', 'hestia_c2');
require_once($_SERVER['DOCUMENT_ROOT'] . '/include/std_config.php');
?>
<!DOCTYPE html>
<html lang="en-GB">
<?php
include_once(module('head_begin'));
?>
</head>

<body>
	<div id="content" class="content container" role="main">

		<!-- <iframe
			src="http://10.0.150.50:8889/cam?autoplay=true&muted=true&controls=false"
			style="width: 640px; height: 480px; border: 0;"
			allow="autoplay; fullscreen">
		</iframe> -->

		<div class="row">
			<video id="cam" autoplay playsinline muted controls style="max-width: 100%;"></video>
		</div>


	</div><!-- .content .container -->

	<?php include(module('footer')); ?>
</body>

</html>