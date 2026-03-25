$(document).ready(function(){
	$("#email").on('input',function(){
		$("#loading").removeClass("d-none");
	})


	$("#email").on('change',function(){
		var email = $("#email").val();

		$.ajax({

			type : "POST",
			url : "php/email_authocation.php",
			data : {email: email},

			success:function(response)
			{
				if(response.trim() == "notfound")
				{
						$("#loading i")
					.removeClass("fa-spinner fa-spin")
					.addClass("fa-check-circle text-success");

				}
				else
				{
					$("#loading i").removeClass("fa-spinner fa-spin")
					.addClass("fa-times-circle text-danger");
					$("#singup_btn").addClass("disabled btn-secondary");
				}


			}
		})
	})



})