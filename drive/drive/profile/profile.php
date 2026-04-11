<?php

	session_start();

	if(!empty($_SESSION['users']))
	{	

		$user = $_SESSION['users'];
	}
	else
	{
		header("Location:../index.php");
	}

?>

<!DOCTYPE html>
<html>
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>profile</title>
</head>
<body>

</body>
</html>


