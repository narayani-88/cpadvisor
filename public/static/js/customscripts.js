$(document).ready(function () {
	$.ajaxSetup({
		headers: {
			'X-CSRF-Token': $('meta[name="csrf-token"]').attr('content')
		}
	});

});

// $('body').on('click', '[data-bs-toggle="modal"]', function(){
// 	$($(this).data("target")+' .modal-dialog').load($(this).attr('href'));
//    });

jQuery('body').on('click', '[data-bs-toggle="modal"]', function () {
	console.log($($(this).data("target") + ' .modal-dialog'));
	$($(this).data("target") + ' .modal-dialog').load($(this).attr('href'));
});


//universal ajax submit function
jQuery(document).on('click', '.ajax-submit', function (e) {

	e.preventDefault();
	e.stopPropagation();
	var submit_btn = jQuery(this);
	var btn_name = jQuery(this).html();
	var new_btn_name = 'Loading...'
	var form = jQuery(this).parents('form:first');
	var method = jQuery(form).attr('method');
	var url = jQuery(form).attr('action');
	submit_btn.show();

	if (jQuery('input[name="button_action"]').length == 1 && jQuery(this).val() != '' && jQuery(this).val() != undefined) {
		jQuery('input[name="button_action"]').val(jQuery(this).val());
	}

	if ($(form).find('[name=myfield]').val() != undefined) {
		var htmlCk = CKEDITOR.instances.myfield.getData();
		jQuery("#content-ck").text(htmlCk);
	}

	jQuery(form).ajaxSubmit({
		type: method,
		url: url,
		dataType: 'JSON',
		beforeSend: function () {
			jQuery(submit_btn).html(new_btn_name);
			jQuery(submit_btn).attr('disabled', true);
			jQuery(form).find('.form-group').removeClass('has-error');
			jQuery(form).find('.help-block').remove();

			jQuery(document).find('#invoice-created').hide();
		},
		success: function (data) {

			if (data.redirect_url) {
				window.open(data.redirect_url, '_blank');
			}
			if (data.status == 1) {
				jQuery(submit_btn).attr('disabled', true);

				if (data.call_function && data.call_function != 'undefined') {
					if (typeof window[data.call_function] === 'function') {
						window[data.call_function](data.data);
					} else {
						console.log("Function not found:", data.call_function);
					}
					return false;
				}

				if (data.close_modal && data.close_modal == true) {
					jQuery('#' + data.modal_id).find('.modal-body').html(data);
					jQuery('#' + data.modal_id).modal('hide');
				}

				if (data.replace_html_by_class && data.replace_html_by_class != 'undefined') {
					jQuery('#' + data.replace_html_by_class).html(data.data);
					return false;
				}

				if (data.reload_url) {
					setTimeout(function () { location.reload(); }, 2000);
				}

				if (data.payment && data.payment != 'undefined') {
					jQuery(document).find('#payment_value').val(JSON.stringify(data.payment));
					jQuery(document).find('#payment_button').trigger('click');
					return false;
				}

				if (data.type == 'notify') {
					showNotification(data.msg, 'success');

					if (data.redirect && data.redirect != 'undefined') {
						setTimeout(function () { location.replace(data.redirect); }, 2000);
					} else if (data.triggerclick && data.triggerclick != 'undefined') {
						setTimeout(function () { jQuery(document).find('.' + data.triggerclick).trigger('click'); }, 2000);
					} else if (typeof data.refresh != 'undefined') {
						setTimeout(function () { location.reload(); }, 2000);
					}
				} else {
					swal({
						title: "Done",
						html: data.msg,
						type: "success",
						allowEscapeKey: false
					}).then(function (result) {
						if (data.redirect && data.redirect != 'undefined') {
							location.replace(data.redirect);
						} else if (data.triggerclick && data.triggerclick != 'undefined') {
							jQuery(document).find('.' + data.triggerclick).trigger('click');
						} else if (typeof data.hide_by_class != 'undefined') {
							jQuery(document).find('.' + data.hide_by_class).hide();
						} else if (typeof data.remove_by_class != 'undefined') {
							jQuery(document).find('.' + data.remove_by_class).remove();
						} else if (typeof data.refresh != 'undefined') {
							location.reload();
						} else if (typeof data.closswal != 'undefined') {
							swal.close();
							if (data.swaltriggerclick && data.swaltriggerclick != 'undefined') {
								jQuery('.' + data.swaltriggertrigger).trigger(data.swaltriggerclick);
							} else {
								jQuery('.' + data.swaltriggertrigger).trigger('change');
							}
						} else if (data.modalclose != 'undefined' && data.trigger_class != 'undefined' && data.trigger_type != 'undefined') {
							jQuery('#' + data.modalclose).modal('hide');
							jQuery('#' + data.modalclose).on("hidden.bs.modal", function () { });
							jQuery('.' + data.trigger_class).trigger(data.trigger_type);
						} else {
							location.reload();
						}
					});

					if (data.redirect_bank && data.redirect_bank != 'undefined') {
						location.href = data.redirect_bank;
					}
				}

				if (data.txt_box_name != undefined && data.txt_box_value != undefined) {
					jQuery(document).find('input[name="' + data.txt_box_name + '"]').val(data.txt_box_value);
				}

				if (data.html_div != undefined && data.html_data != undefined) {
					jQuery(document).find('.' + data.html_div).html(data.html_data);
				}

				if (data.append_html_div != undefined && data.append_html_data != undefined) {
					jQuery(document).find('.' + data.append_html_div).append(data.append_html_data);
				}

				if (data.ac_id != undefined && data.ac_id_value != undefined) {
					jQuery(document).find('input[name="' + data.ac_id + '"]').val(data.ac_id_value);
				}

				if (data.ac_name != undefined && data.ac_name_value != undefined) {
					jQuery(document).find('input[name="' + data.ac_name + '"]').val(data.ac_name_value);
				}

				if (data.trigger_class != undefined && data.trigger_type != undefined) {
					jQuery(document).find('.' + data.trigger_class).trigger(data.trigger_type);
				}
			} else if (data.status == 2) {

				if (data.type == 'swal') {
					// sweetAlert("Oops...", data.msg, "error");
					swal({
						title: "Oops",
						html: data.msg,
						type: "error",
						allowEscapeKey: false
					}).then(function (result) {
						if (data.redirect && data.redirect != 'undefined') {
							setTimeout(function () { location.replace(data.redirect); }, 5000);
						} else if (data.triggerclick && data.triggerclick != 'undefined') {
							setTimeout(function () { jQuery(document).find('.' + data.triggerclick).trigger('click'); }, 5000);
						} else if (typeof data.refresh != 'undefined') {
							setTimeout(function () { location.reload(); }, 5000);
						}
					});
				} else if (data.type == 'notify') {
					showNotification(data.msg, 'error');
					if (data.redirect && data.redirect != 'undefined') {
						setTimeout(function () { location.replace(data.redirect); }, 5000);
					} else if (data.triggerclick && data.triggerclick != 'undefined') {
						setTimeout(function () { jQuery(document).find('.' + data.triggerclick).trigger('click'); }, 5000);
					} else if (typeof data.refresh != 'undefined') {
						setTimeout(function () { location.reload(); }, 5000);
					}
				}
			} else if (data.status == 3) {
				if (data.load_script_function && data.load_script_function != 'undefined') {
					window[data.load_script_function](data.has_tax);
				}
			}
		},
		error: function (data) {
			jQuery.each(data.responseJSON.errors, function (key, index) {
				console.log('hello');

				if (key == 'hide_button') {
					submit_btn.hide();
				}

				if (~key.indexOf(".")) {
					key = key.replace(/\./gi, '-');
					jQuery('#' + key).closest('.form-group').addClass('has-error').append('<span class="help-block">' + index[0] + '</span>');
				} else {
					var input = jQuery(form).find('[name="' + key + '"]');
					input.closest('.form-group').addClass('has-error').append('<span class="help-block">' + index[0] + '</span>');
				}
			});
		},
		complete: function () {
			jQuery(submit_btn).html(btn_name);
			jQuery(submit_btn).attr('disabled', false);
		}
	});
});

jQuery(document).on('click', '.modal-submit', function (e) {

	e.preventDefault();
	e.stopPropagation();
	var submit_btn = jQuery(this);
	var btn_name = jQuery(this).html();
	var new_btn_name = 'Loading...'
	var form = jQuery(this).parents('form:first');
	var method = jQuery(form).attr('method');
	var url = jQuery(form).attr('action');
	var modal = jQuery(this).closest('.modal').attr('id');

	jQuery(form).ajaxSubmit({
		type: method,
		url: url,
		dataType: 'JSON',
		beforeSend: function () {
			jQuery(submit_btn).html(new_btn_name);
			jQuery(submit_btn).attr('disabled', true);
			jQuery(form).find('.form-group').removeClass('has-error');
			jQuery(form).find('.help-block').remove();
		},
		success: function (data) {
			if (data.status == 1) {
				jQuery(submit_btn).attr('disabled', true);
				jQuery('#' + modal).modal('hide');
				jQuery("#" + modal).on("hidden.bs.modal", function () {
					jQuery(".modal-content").html(" ");
				});


				if (data.type == 'notify') {
					showNotification(data.msg, 'success');

					if (data.redirect && data.redirect != 'undefined') {
						setTimeout(function () { location.replace(data.redirect); }, 2000);
					} else if (data.triggerclick && data.triggerclick != 'undefined') {
						setTimeout(function () { jQuery(document).find('.' + data.triggerclick).trigger('click'); }, 2000);
					} else if (typeof data.refresh != 'undefined') {
						setTimeout(function () { location.reload(); }, 2000);
					}
				} else {
					swal({
						title: "Done",
						text: data.msg,
						type: "success",
						closeOnConfirm: true,
						allowEscapeKey: false
					}).then(function (result) {
						if (data.trigger_click && data.trigger_click != 'undefined') {
							jQuery(document).find('.' + data.trigger_click).trigger('click');
						}

						if (data.append_html != '' && data.append_html != 'undefined') {
							jQuery('.' + data.html).append(data.append_html);
						}

						if (data.html != 'undefined' && data.trigger != 'undefined') {
							jQuery('.' + data.html).trigger(data.trigger);
						}

						if (typeof data.refresh != 'undefined') {
							setTimeout(function () { location.reload(); }, 1000);
						}

						if (data.redirect && data.redirect != 'undefined') {
							setTimeout(function () { location.replace(data.redirect); }, 2000);
						}

					});
				}

			} else if (data.status == 2) {
				if (data.type == 'swal') {
					sweetAlert("Oops...", data.msg, "error");
					if (typeof data.refresh != 'undefined') {
						setTimeout(function () { location.reload(); }, 1000);
					}
				} else if (data.type == 'notify') {
					showNotification(data.msg, 'error');
				}
			} else if (data.status == 3) {
				jQuery(submit_btn).attr('disabled', true);
				jQuery('#' + modal).modal('hide');
				if (data.triggerclick && data.triggerclick != 'undefined') {
					//setTimeout(function () {
					jQuery(document).find('.' + data.triggerclick).trigger('click');
					//}, 2000);
				} else if (typeof data.refresh != 'undefined') {
					setTimeout(function () { location.reload(); }, 2000);
				}
			}
		},
		error: function (data) {
			jQuery.each(data.responseJSON.errors, function (key, index) {
				if (~key.indexOf(".")) {
					key = key.replace(/\./gi, '-');
					jQuery('#' + key).closest('.form-group').addClass('has-error').append('<span class="help-block">' + index[0] + '</span>');
				} else {
					var input = jQuery(form).find('[name="' + key + '"]');
					input.closest('.form-group').addClass('has-error').append('<span class="help-block">' + index[0] + '</span>');
				}
			});
		},
		complete: function () {
			jQuery(submit_btn).html(btn_name);
			jQuery(submit_btn).attr('disabled', false);
		}
	});
});

jQuery(document).on('click', '.credit-transfer', function (e) {

	e.preventDefault();
	e.stopPropagation();
	var submit_btn = jQuery(this);
	var btn_name = jQuery(this).html();
	var new_btn_name = 'Loading...'
	var form = jQuery(this).parents('form:first');
	var method = jQuery(form).attr('method');
	var url = jQuery(form).attr('action');
	var modal = jQuery(this).closest('.modal').attr('id');

	jQuery(form).ajaxSubmit({
		type: method,
		url: url,
		dataType: 'JSON',
		beforeSend: function () {
			jQuery(submit_btn).html(new_btn_name);
			jQuery(submit_btn).attr('disabled', true);
			jQuery(form).find('.form-group').removeClass('has-error');
			jQuery(form).find('.help-block').remove();
		},
		success: function (data) {
			if (data.status == 1) {
				if (data.append_html != '' && data.append_html != 'undefined') {
					jQuery('.' + data.html).html('');
					jQuery('.' + data.html).append(data.append_html);
				}
			} else if (data.status == 2) {


				if (data.type == 'notify') {
					showNotification(data.msg, 'success');

					if (data.redirect && data.redirect != 'undefined') {
						setTimeout(function () { location.replace(data.redirect); }, 2000);
					} else if (data.triggerclick && data.triggerclick != 'undefined') {
						setTimeout(function () { jQuery(document).find('.' + data.triggerclick).trigger('click'); }, 2000);
					} else if (typeof data.refresh != 'undefined') {
						setTimeout(function () { location.reload(); }, 2000);
					}
				} else {
					swal({
						title: "Done",
						text: data.msg,
						type: "success",
						closeOnConfirm: true,
						allowEscapeKey: false
					}).then(function (result) {
						if (data.trigger_click && data.trigger_click != 'undefined') {
							jQuery(document).find('.' + data.trigger_click).trigger('click');
						}

						if (data.append_html != '' && data.append_html != 'undefined') {
							jQuery('.' + data.html).append(data.append_html);
						}

						if (data.html != 'undefined' && data.trigger != 'undefined') {
							jQuery('.' + data.html).trigger(data.trigger);
						}

						if (typeof data.refresh != 'undefined') {
							setTimeout(function () { location.reload(); }, 100);
						}

						if (data.redirect && data.redirect != 'undefined') {
							setTimeout(function () { location.replace(data.redirect); }, 2000);
						}

					});
				}
			} else if (data.status == 3) {
				if (data.type == 'swal') {
					sweetAlert("Oops...", data.msg, "error");
					if (typeof data.refresh != 'undefined') {
						setTimeout(function () { location.reload(); }, 100);
					}
				} else if (data.type == 'notify') {
					showNotification(data.msg, 'error');
				}
			}

		},
		error: function (data) {
			jQuery.each(data.responseJSON.errors, function (key, index) {
				if (~key.indexOf(".")) {
					key = key.replace(/\./gi, '-');
					jQuery('#' + key).closest('.form-group').addClass('has-error').append('<span class="help-block">' + index[0] + '</span>');
				} else {
					var input = jQuery(form).find('[name="' + key + '"]');
					input.closest('.form-group').addClass('has-error').append('<span class="help-block">' + index[0] + '</span>');
				}
			});
		},
		complete: function () {
			jQuery(submit_btn).html(btn_name);
			jQuery(submit_btn).attr('disabled', false);
		}
	});
});

jQuery(document).on('click', '.frm-submit', function (e) {

	e.preventDefault();
	e.stopPropagation();
	var submit_btn = jQuery(this);
	var btn_name = jQuery(this).html();
	var new_btn_name = 'Loading...';
	var form = jQuery(this).parents('form:first');
	var method = jQuery(form).attr('method');
	var url = jQuery(form).attr('action');

	if (jQuery('input[name="button_action"]').length == 1 && jQuery(this).val() != '' && jQuery(this).val() != undefined) {
		jQuery('input[name="button_action"]').val(jQuery(this).val());
	}

	jQuery(form).ajaxSubmit({
		type: method,
		url: url,
		dataType: 'JSON',
		beforeSend: function () {
			jQuery(submit_btn).html(new_btn_name);
			jQuery(submit_btn).attr('disabled', true);
			jQuery(form).find('.form-fild').removeClass('has-error');
			jQuery(form).find('.form-group').removeClass('has-error');
			jQuery(form).find('.invalid-feedback').remove();
			jQuery(form).find('.help-block').remove();

			jQuery('.resend').hide();
		},
		error: function (data) {
			/*jQuery.each(data.responseJSON.errors, function (key, index) {
			  if (~key.indexOf(".")) {
				key = key.replace(/\./gi, '-');
				jQuery('#' + key).closest('.form-group').addClass('has-error').append('<span class="invalid-feedback">' + index[0] + '</span>');
			  } else {
				var input = jQuery(form).find('[name="' + key + '"]');
				input.closest('.form-fild').addClass('has-error').append('<span class="invalid-feedback">' + index[0] + '</span>');
			  }
			});

			jQuery(form).addClass('custom-validated');*/
			jQuery.each(data.responseJSON.errors, function (key, index) {
				if (~key.indexOf(".")) {
					key = key.replace(/\./gi, '-');
					jQuery('#' + key).closest('.form-group').addClass('has-error').append('<span class="help-block">' + index[0] + '</span>');
				} else {
					var input = jQuery(form).find('[name="' + key + '"]');
					input.closest('.form-group').addClass('has-error').append('<span class="help-block">' + index[0] + '</span>');
				}
			});
		},
		success: function (data) {
			console.log(data.status);
			if (data.status == 1) {
				jQuery(submit_btn).attr('disabled', true);

				if (data.close_modal && data.close_modal == true) {
					jQuery('#' + data.modal_id).find('.modal-body').html(data);
					jQuery('#' + data.modal_id).modal('hide');
				}

				if (data.type == 'notify') {
					showNotification(data.msg, 'success');

					if (data.redirect && data.redirect != 'undefined') {
						setTimeout(function () { location.replace(data.redirect); }, 2000);
					} else if (data.triggerclick && data.triggerclick != 'undefined') {
						setTimeout(function () { jQuery(document).find('.' + data.triggerclick).trigger('click'); }, 2000);
					} else if (typeof data.refresh != 'undefined') {
						setTimeout(function () { location.reload(); }, 2000);
					} else if (data.html && data.html != 'undefined') {
						jQuery(document).find('.' + data.trigger_click).trigger('click');

						setTimeout(function () {
							if (data.job_id && data.job_id != 'undefined') {
								submision(data.job_id, data.url);
							}
						}, 1000);
					}
				} else {
					swal({
						title: "Done",
						text: data.msg,
						type: "success",
						closeOnConfirm: true,
						allowEscapeKey: false
					},
						function () {
							if (data.redirect && data.redirect != 'undefined') {
								location.replace(data.redirect);
							} else if (data.triggerclick && data.triggerclick != 'undefined') {
								jQuery(document).find('.' + data.triggerclick).trigger('click');
							} else if (typeof data.refresh != 'undefined') {
								location.reload();
							}
						});
				}

				if (data.txt_box_name != undefined && data.txt_box_value != undefined) {
					jQuery(document).find('input[name="' + data.txt_box_name + '"]').val(data.txt_box_value);
				}

				if (data.html_div != undefined && data.html_data != undefined) {
					jQuery(document).find('.' + data.html_div).html(data.html_data);
				}

				if (data.append_html_div != undefined && data.append_html_data != undefined) {
					jQuery(document).find('.' + data.append_html_div).append(data.append_html_data);
				}

				if (data.ac_id != undefined && data.ac_id_value != undefined) {
					jQuery(document).find('input[name="' + data.ac_id + '"]').val(data.ac_id_value);
				}

				if (data.ac_name != undefined && data.ac_name_value != undefined) {
					jQuery(document).find('input[name="' + data.ac_name + '"]').val(data.ac_name_value);
				}

				if (data.trigger_class != undefined && data.trigger_type != undefined) {
					jQuery(document).find('.' + data.trigger_class).trigger(data.trigger_type);
				}
			} else if (data.status == 2) {
				if (data.type == 'swal') {
					sweetAlert("Oops...", data.msg, "error");
				} else if (data.type == 'notify') {
					showNotification(data.msg, 'error');
				}

				if (data.div_show) {
					jQuery('#' + data.div_show).show();
				}

				if (data.redirect && data.redirect != 'undefined') {
					setTimeout(function () { location.replace(data.redirect); }, 5000);
				} else if (data.triggerclick && data.triggerclick != 'undefined') {
					setTimeout(function () { jQuery(document).find('.' + data.triggerclick).trigger('click'); }, 5000);
				} else if (typeof data.refresh != 'undefined') {
					setTimeout(function () { location.reload(); }, 5000);
				}
			} else if (data.status == 3) {
				if (data.load_script_function && data.load_script_function != 'undefined') {
					window[data.load_script_function](data.has_tax);
				}
			}
		},
		complete: function () {
			jQuery(submit_btn).html(btn_name);
			jQuery(submit_btn).attr('disabled', false);
		}
	});
});

jQuery(document).on('click', '.btn-resume-download', function (e) {
	e.preventDefault();
	var url = jQuery(this).attr('href');
	var $title = "Download Resume";
	var $msg = "Are You Sure You Want To Download Resume ?";
	var $method = "GET";
	swal({
		title: $title,
		text: $msg,
		type: "warning",
		showCancelButton: true,
	}).then(function (result) {
		if (result.value) {
			jQuery.ajax({
				url: url,
				method: 'GET',
				xhrFields: {
					responseType: 'blob'
				},
				headers: { 'Cache-control': 'no-cache' },
				success: function (data, textStatus, jqXHR) {
					if (data.response == 2) {
						swal("Oops...", data.msg, "error");
					} else {
						let filename = jqXHR.getResponseHeader('1');
						let blob = new Blob([data], { type: 'application/pdf' });
						let url = URL.createObjectURL(blob);
						var a = document.createElement('a');
						a.href = url;
						a.download = filename;
						document.body.appendChild(a);
						a.click()
					}
				},
			});
		}
	});

});

jQuery(document).on('click', '.btn-delete', function (e) {
	e.preventDefault();
	var url = jQuery(this).attr('href');
	var $title = "Delete Data";
	var $msg = "Are You Sure You Want To Delete Data";
	var $method = "DELETE";
	swal({
		title: $title,
		text: $msg,
		type: "warning",
		showCancelButton: true,
		closeOnConfirm: false,
		showLoaderOnConfirm: true,
	}).then(function (result) {
		if (result.value) {
			jQuery.ajax({
				type: $method,
				data: { _method: $method },
				dataType: 'JSON',
				url: url,
				success: function (data) {

					if (data.response == 1) {
						swal({
							title: "Done",
							text: data.msg,
							type: "success",
							closeOnConfirm: true,
							allowEscapeKey: false
						}).then(function (result) {
							if (data.triggerclick && data.triggerclick != 'undefined') {
								jQuery(document).find('.' + data.triggerclick).trigger('click');
							}

							if (typeof data.refresh != 'undefined') {
								location.reload();
							}

							if (typeof data.remove_by_class != 'undefined') {
								jQuery(document).find('.' + data.remove_by_class).remove();
							}
						});
					} else if (data.response == 2) {
						swal("Oops...", data.msg, "error");
					} else if (data.response == 3) {
						swal(data.msg);
						if (data.triggerclick && data.triggerclick != 'undefined') {
							jQuery(document).find('.' + data.triggerclick).trigger('click');
						}
					}
				},
			});
		}
	});

});

//submision function

function submision(job_id, url) {
	var $method = "POST";
	jQuery.ajax({
		type: $method,
		data: { _method: $method },
		dataType: 'JSON',
		url: url,
		beforeSend: function () {
			swal({
				title: "Job Applying...",
				text: "Please wait",
				imageUrl: "./assets/img/ajax-loader.gif",
				showConfirmButton: false,
				allowOutsideClick: false
			});
		},
		success: function (data) {

			if (data.response && data.response == 2) {
				swal({
					title: data.msg,
					text: data.msg,
					type: "warning",
					showConfirmButton: false,
					timer: 1000
				}).then(function (result) {
					setTimeout(function () { location.reload(); }, 1000);
				});
			} else {
				swal({
					title: "Done",
					text: data.msg,
					type: "success",
					showConfirmButton: false,
					timer: 1000
				}).then(function (result) {

					showNotification(data.msg, data.type);

					setTimeout(function () { location.reload(); }, 2000);
				});
			}

		},
	});
}

jQuery(document).on('click', '.btn-submision', function (e) {
	e.preventDefault();
	var submit_btn = jQuery(this);

	var job_id = jQuery(this).attr('data-job_id');

	var btn_name = jQuery(this).html();
	var new_btn_name = 'Loading...'

	var url = jQuery(this).attr('href');

	var $method = "POST";

	jQuery.ajax({
		type: $method,
		data: { _method: $method },
		dataType: 'JSON',
		url: url,
		beforeSend: function () {
			jQuery(submit_btn).html(new_btn_name);
			jQuery(submit_btn).attr('disabled', true);
			swal({
				title: "Job Applying...",
				text: "Please wait",
				imageUrl: "./assets/img/ajax-loader.gif",
				showConfirmButton: false,
				allowOutsideClick: false
			});
		},
		success: function (data) {

			if (data.response == 1) {
				swal({
					title: "Done",
					text: data.msg,
					type: 'success',
					showConfirmButton: false,
					timer: 1000
				}).then(function (result) {

					showNotification(data.msg, data.type);
					if (data.redirect && data.redirect != 'undefined') {
						setTimeout(function () { location.replace(data.redirect); }, 2000);
					} else if (data.triggerclick && data.triggerclick != 'undefined') {
						setTimeout(function () { jQuery(document).find('.' + data.triggerclick).trigger('click'); }, 2000);
					} else if (typeof data.refresh != 'undefined') {
						setTimeout(function () { location.reload(); }, 2000);
					} else if (typeof data.hide_by_class != 'undefined') {
						jQuery('.' + data.hide_by_class).hide();
					}
				});
			} else if (data.response == 2) {
				swal({
					title: "",
					text: data.msg,
					type: 'warning',
					showConfirmButton: false,
					timer: 1000
				}).then(function (result) {

					jQuery(submit_btn).html('<i class="fa fa-paper-plane"></i> Apply Now');

					showNotification(data.msg, data.type);

				});
			}


		},
	});

});


jQuery(document).on('click', '.btn-submision-submit', function (e) {

	e.preventDefault();
	e.stopPropagation();
	var submit_btn = jQuery(this);
	var btn_name = jQuery(this).html();
	var new_btn_name = 'Loading...'
	var form = jQuery(this).parents('form:first');
	var method = jQuery(form).attr('method');
	var url = jQuery(form).attr('action');

	if (jQuery('input[name="button_action"]').length == 1 && jQuery(this).val() != '' && jQuery(this).val() != undefined) {
		jQuery('input[name="button_action"]').val(jQuery(this).val());
	}

	jQuery(form).ajaxSubmit({
		type: method,
		url: url,
		dataType: 'JSON',
		beforeSend: function () {
			jQuery(submit_btn).html(new_btn_name);
			jQuery(submit_btn).attr('disabled', true);
			jQuery(form).find('.form-group').removeClass('has-error');
			jQuery(form).find('.help-block').remove();

			jQuery(document).find('#invoice-created').hide();
		},
		success: function (data) {

			if (data.response == 1) {
				jQuery(submit_btn).attr('disabled', true);

				if (data.close_modal && data.close_modal == true) {
					jQuery('#' + data.modal_id).find('.modal-body').html(data);
					jQuery('#' + data.modal_id).modal('hide');
				}

				swal({
					title: "Done",
					text: data.msg,
					type: 'success',
					showConfirmButton: false,
					timer: 1000
				}).then(function (result) {

					showNotification(data.msg, data.type);
					if (data.redirect && data.redirect != 'undefined') {
						setTimeout(function () { location.replace(data.redirect); }, 2000);
					} else if (data.triggerclick && data.triggerclick != 'undefined') {
						setTimeout(function () { jQuery(document).find('.' + data.triggerclick).trigger('click'); }, 2000);
					} else if (typeof data.refresh != 'undefined') {
						setTimeout(function () { location.reload(); }, 2000);
					} else if (typeof data.hide_by_class != 'undefined') {
						// jQuery('.'+data.hide_by_class).hide();
						jQuery('.' + data.hide_by_class).addClass('hide-btn');
					}
					if (typeof data.show_by_class != 'undefined') {
						jQuery('.' + data.show_by_class).removeClass('hide-btn');
					}
				});

			} else if (data.response == 2) {

				if (data.close_modal && data.close_modal == true) {
					jQuery('#' + data.modal_id).find('.modal-body').html(data);
					jQuery('#' + data.modal_id).modal('hide');
				}

				swal({
					title: "",
					text: data.msg,
					type: 'warning',
					showConfirmButton: false,
					timer: 1000
				}).then(function (result) {

					jQuery(submit_btn).html('Submit');

					showNotification(data.msg, data.type);

				});
			}
		},
		error: function (data) {
			jQuery.each(data.responseJSON.errors, function (key, index) {
				if (~key.indexOf(".")) {
					key = key.replace(/\./gi, '-');
					jQuery('#' + key).closest('.form-group').addClass('has-error').append('<span class="help-block">' + index[0] + '</span>');
				} else {
					var input = jQuery(form).find('[name="' + key + '"]');
					input.closest('.form-group').addClass('has-error').append('<span class="help-block">' + index[0] + '</span>');
				}
			});
		},
		complete: function () {
			jQuery(submit_btn).html(btn_name);
			jQuery(submit_btn).attr('disabled', false);
		}
	});
});


jQuery(document).on('click', '.btn-notfiy-old', function (e) {

	e.preventDefault();
	var url = jQuery(this).attr('href');
	var $method = "POST";
	jQuery.ajax({
		type: $method,
		data: { _method: $method },
		dataType: 'JSON',
		url: url,
		beforeSend: function () {
			jQuery(submit_btn).html(new_btn_name);
			jQuery(submit_btn).attr('disabled', true);
			jQuery(form).find('.form-group').removeClass('has-error');
			jQuery(form).find('.help-block').remove();
		},
		success: function (data) {

			if (data.response == 1) {
				swal({
					title: "Done",
					text: data.msg,
					type: 'success',
					showConfirmButton: false,
					timer: 1000
				}).then(function (result) {

					showNotification(data.msg, data.type);
					if (data.redirect && data.redirect != 'undefined') {
						setTimeout(function () { location.replace(data.redirect); }, 2000);
					} else if (data.triggerclick && data.triggerclick != 'undefined') {
						setTimeout(function () { jQuery(document).find('.' + data.triggerclick).trigger('click'); }, 2000);
					} else if (typeof data.refresh != 'undefined') {
						setTimeout(function () { location.reload(); }, 2000);
					} else if (typeof data.hide_by_class != 'undefined') {
						jQuery('.' + data.hide_by_class).hide();
					}
				});
			} else if (data.response == 2) {
				swal({
					title: "Done",
					text: data.msg,
					type: 'warning',
					showConfirmButton: false,
					timer: 1000
				}).then(function (result) {

					jQuery(submit_btn).html('<i class="fa fa-paper-plane"></i> Apply Now');

					showNotification(data.msg, data.type);

				});
			}

		},
	});

});

jQuery(document).on('click', '.ajax-table-report-submit', function (e) {
	e.preventDefault();
	e.stopPropagation();
	var submit_btn = jQuery(this);
	var btn_name = jQuery(this).html();
	var new_btn_name = 'Loading...'
	var form = jQuery(this).parents('form:first');
	var method = jQuery(form).attr('method');
	var url = jQuery(form).attr('action');
	var table_name = '#' + jQuery(this).data('tableid');

	var table_blank = false;
	if (jQuery(this).attr('data-table') != undefined && jQuery(this).attr('data-table') != '' && jQuery(this).attr('data-table') == 'blank') {
		var table_blank = true;
	}

	if (jQuery(this).attr('data-submit') != undefined && jQuery(this).attr('data-submit') != '' && jQuery(this).attr('data-submit') == 'sortTable') {
		$(table_name).trigger('sortRestart').trigger('filterReset');
	}
	if (jQuery('input[name="button_action"]').length == 1 && jQuery(this).val() != '' && jQuery(this).val() != undefined) {
		jQuery('input[name="button_action"]').val(jQuery(this).val());
	}


	jQuery(form).ajaxSubmit({
		type: method,
		url: url,
		dataType: 'JSON',
		beforeSend: function () {
			jQuery(submit_btn).html(new_btn_name);
			jQuery(submit_btn).attr('disabled', true);
			jQuery(form).find('.form-group').removeClass('has-error');
			jQuery(form).find('.help-block').remove();

			if (table_blank != undefined && table_blank == true) {
				jQuery(table_name).html('');
			} else {
				$th_count = jQuery(table_name).find('thead tr th').length;
				$o_th_count = jQuery(table_name).attr('data-totalth');

				if ($o_th_count != undefined && $o_th_count != '') {
					$th_count = $o_th_count;
				}

				jQuery(table_name).find('tfoot').html('  ');
				jQuery(table_name).find('tbody').html('<tr><td colspan="' + $th_count + '"><h2 class="text-center" style="margin: 50px 0;"><i class="fa fa-spin fa-refresh"></i>&nbsp;Loading....</h2></td></tr>');
			}

			if (submit_btn.attr('data-submit') != undefined && submit_btn.attr('data-submit') != '' && submit_btn.attr('data-submit') == 'sortTable') {
				$.tablesorter.destroy(table_name, true, function (table) { });
			}
		},
		success: function (data) {
			if (jQuery(table_name).length > 0) {
				if (data['records'] != '') {
					jQuery(document).find('.detail-total-records span').html(data['records']);
				} else {
					jQuery(document).find('.detail-total-records span').html(0);
				}

				if (data['records'] > 0) {
					jQuery('.print').show();
					jQuery('#detail-export').show();
				} else {
					jQuery('.print').hide();
					jQuery('#detail-export').hide();
				}

				if (data['table'] != '') {
					if (data['thead'] != undefined && data['thead'] == 'true') {
						jQuery(table_name).html(data['table']);
					} else {
						jQuery(table_name).find('tbody').html(data['table']);
					}
				} else {
					$td_count = jQuery(table_name).find('thead tr th').length;
					jQuery(table_name).find('tbody').html('<tr><td colspan="' + $td_count + '">No Data To Show !!</td></tr>');
				}

				if (typeof data['tfoot'] != 'undefined' && data['tfoot'] != '') {
					jQuery(table_name).find('tfoot').html(data['tfoot']);
				}
				/*if (typeof data['tableSort'] != 'undefined'  && data['tableSort'] == 1 && data['table'] != '') {
					sortTable(data['sortTable']);
				}*/

				if (typeof data['datatable'] != 'undefined') {
					var dTable = '';
					if (data['datatable'] == true) {
						dTable = jQuery(table_name).DataTable({ "retrieve": true, "paging": false });
					}
				}

				if (typeof data['sticky'] != 'undefined' && data['sticky'] == 'true') {
					jQuery(table_name).stickySort();
				}

				if (data['trigger'] && data['trigger'] != 'undefined') {
					jQuery(document).find('.' + data['trigger_class']).trigger('click');
				}

				if (typeof data['popover'] != 'undefined' && data['popover'] != '') {
					jQuery('[data-toggle="popover"]').popover();
				}


				jQuery("html, body").animate({ scrollTop: 1 }, "slow");

				if (jQuery(table_name + ' thead').find('th.default-sorting-asc').length == 1) {
					setTimeout(jQuery(table_name + ' thead').find('th.default-sorting-asc').trigger('click'), 100);
				}

				if (jQuery(table_name + ' thead').find('th.default-sorting-desc').length == 1) {
					setTimeout(jQuery(table_name + ' thead').find('th.default-sorting-desc').trigger('click'), 100);
					setTimeout(jQuery(table_name + ' thead').find('th.default-sorting-desc').trigger('click'), 100);
				}
			}
		},
		complete: function () {
			jQuery(submit_btn).html(btn_name);
			jQuery(submit_btn).attr('disabled', false);
		}
	});
});

jQuery(".select2").select2({
	templateResult: template,
	templateSelection: template_selected,
	escapeMarkup: function (m) {
		return m;
	}
});

jQuery(document).on('change', '.select-change', function (e) {

	e.preventDefault();
	e.stopPropagation();

	var val = jQuery(this).val();
	var target = jQuery(this).attr('data-target');
	var string = jQuery(this).attr('data-string');
	var url = jQuery(this).attr('data-url');
	var type = jQuery(this).attr('data-type');
	var other = jQuery(this).attr('data-other-target');
	var trigger = jQuery(this).attr('select-trigger');
	var data_current_id = jQuery(this).attr('data-current-id');

	/*jQuery('.state-url').css('display','none');*/
	jQuery('.city-url').css('display', 'none');


	jQuery.ajax({
		type: type,
		url: url + '?' + string + '=' + val,
		data: { 'current_id': data_current_id },
		dataType: 'JSON',
		beforeSend: function () {
			jQuery('#' + target).html('<option value="">Loading..</option>');

			if (other != '' && other != 'undefined') {

				jQuery('.' + other).html('<option value="">Choose..</option>');
			}
		},
		success: function (data) {
			if (data.parent_id != '' && data.parent_id != undefined) {
				jQuery('.' + data.child_class).show();

				jQuery('.' + data.sub_child_class).show();

				if (data.child_class != '' && data.child_url != '') {
					jQuery('.' + data.child_class).attr('href', data.child_url);
				}

			} else {
				jQuery('.' + data.child_class).css('display', 'none');
				jQuery('.' + data.sub_child_class).css('display', 'none');
			}

			jQuery('#' + target).html(data.options);

			if (trigger != '' && trigger != 'undefined') {
				jQuery("." + trigger).trigger("change");
			}
		},
	});

});

jQuery(document).on('click', '.report-submit', function (e) {

	e.preventDefault();
	e.stopPropagation();
	var submit_btn = jQuery(this);
	var btn_name = jQuery(this).html();
	var new_btn_name = 'Loading...'
	var form = jQuery(this).parents('form:first');
	var method = jQuery(form).attr('method');
	var url = jQuery(form).attr('action');

	var is_paginate = 0;

	if (jQuery(this).attr('data-pagination') != 'undefined' && jQuery(this).attr('data-pagination') == true) {
		is_paginate = 1;
	}

	jQuery(form).ajaxSubmit({
		type: method,
		url: url,
		dataType: 'JSON',
		beforeSend: function () {
			jQuery(submit_btn).html(new_btn_name);
			jQuery(submit_btn).attr('disabled', true);
			jQuery(form).find('.form-group').removeClass('has-error');
			jQuery(form).find('.help-block').remove();
		},
		success: function (data) {
			if (jQuery('#report-table-details').length > 0) {
				if (data['records'] != '') {
					jQuery(document).find('.total-records span').html(data['records']);
				} else {
					jQuery(document).find('.total-records span').html(0);
				}

				if (data['records'] > 0) {
					jQuery('.print').show();
					jQuery('#export').show();
				} else {
					jQuery('.print').hide();
					jQuery('#export').hide();
				}

				if (data['table'] != '') {
					if (data['thead'] != undefined && data['thead'] == 'true') {
						jQuery('#report-table-details').html(data['table']);
					} else {
						jQuery('#report-table-details').find('tbody').html(data['table']);
					}
				} else {
					$td_count = jQuery('#report-table-details').find('thead tr th').length;
					jQuery('#report-table-details').find('tbody').html('<tr><td colspan="' + $td_count + '" class="text-center"> No Records </td></tr>');
				}

				if (typeof data['tfoot'] != 'undefined' && data['tfoot'] != '') {
					jQuery('#report-table-details').find('tfoot').html(data['tfoot']);
				}


				if (typeof data['tfoot'] != 'undefined' && data['tfoot'] != '') {
					jQuery('#report-table-details').find('tfoot').html(data['tfoot']);
				}

				if (typeof data['pagination'] != 'undefined' && data['pagination'] != '') {
					jQuery('.table-pagination-div').html(data['pagination']);
				} else {
					jQuery('.table-pagination-div').html('');
				}
			}
		},
		error: function (data) {
			jQuery.each(data.responseJSON, function (key, index) {
				if (~key.indexOf(".")) {
					key = key.replace(/\./gi, '-');
					jQuery('#' + key).closest('.form-group').addClass('has-error').append('<span class="help-block">' + index[0] + '</span>');
				} else {
					var input = jQuery(form).find('[name="' + key + '"]');
					input.closest('.form-group').addClass('has-error').append('<span class="help-block">' + index[0] + '</span>');
				}
			});
		},
		complete: function () {
			jQuery(submit_btn).html(btn_name);
			jQuery(submit_btn).attr('disabled', false);
		}
	});
});

jQuery(document).on('click', '.btn-save', function (e) {
	e.preventDefault();
	e.stopPropagation();
	formData = [];

	var form = jQuery(this).parents('form:first');
	var formData = new FormData();
	var submit_btn = jQuery(this);
	var btn_name = jQuery(this).html();
	var target = jQuery(this).attr('data-target');
	var new_btn_name = 'Loading...';
	var url = target;
	formData.csrfToken = "{{csrf_token()}}";

	jQuery(this).closest('tr').find('input').each(function (index, value) {
		if (value.type == 'file') {
			var file_value = jQuery(this)[0].files[0];

			if (file_value == undefined) {
				file_value = '';
			}
			formData.append(jQuery(this).attr('name'), file_value);
		} else {
			formData.append(jQuery(this).attr('name'), jQuery(this).val())
		}
	});

	jQuery.ajax({
		type: 'POST',
		data: formData,
		dataType: 'JSON',
		url: url,
		processData: false,
		contentType: false,
		beforeSend: function () {
			jQuery(submit_btn).html(new_btn_name);
			jQuery(submit_btn).attr('disabled', true);
			jQuery(form).find('.form-field').removeClass('has-error');
			jQuery(form).find('.invalid-feedback').remove();
		},
		error: function (data) {

			jQuery.each(data.responseJSON.errors, function (key, index) {

				if (~key.indexOf(".")) {

					key = key.replace(/\./gi, '-');
					console.log(jQuery('#' + key).attr('class'));
					jQuery('#' + key).closest('.form-field').addClass('has-error').append('<span class="invalid-feedback">' + index[0] + '</span>');
				} else {
					var input = jQuery(form).find('[name="' + key + '"]');
					input.closest('.form-field').addClass('has-error').append('<span class="invalid-feedback">' + index[0] + '</span>');
				}
			});

			jQuery(form).addClass('custom-validated');
		},

		success: function (data) {

			swal({
				title: "Done",
				text: data.msg,
				type: "success",
				allowEscapeKey: false
			}).then(function (result) {
				if (data.redirect && data.redirect != 'undefined') {
					location.replace(data.redirect);
				} else if (data.triggerclick && data.triggerclick != 'undefined') {
					jQuery(document).find('.' + data.triggerclick).trigger('click');
				} else if (typeof data.hide_by_class != 'undefined') {
					jQuery(document).find('.' + data.hide_by_class).hide();
				} else if (typeof data.remove_by_class != 'undefined') {
					jQuery(document).find('.' + data.remove_by_class).remove();
				} else if (typeof data.refresh != 'undefined') {
					location.reload();
				} else if (typeof data.closswal != 'undefined') {
					swal.close();
					if (data.swaltriggerclick && data.swaltriggerclick != 'undefined') {
						jQuery('.' + data.swaltriggertrigger).trigger(data.swaltriggerclick);
					} else {
						jQuery('.' + data.swaltriggertrigger).trigger('change');
					}
				} else if (data.modalclose != 'undefined' && data.trigger_class != 'undefined' && data.trigger_type != 'undefined') {
					jQuery('#' + data.modalclose).modal('hide');
					jQuery('#' + data.modalclose).on("hidden.bs.modal", function () { });
					jQuery('.' + data.trigger_class).trigger(data.trigger_type);
				} else {
					location.reload();
				}
			});
		},
		complete: function () {
			jQuery(submit_btn).html(btn_name);
			jQuery(submit_btn).attr('disabled', false);
		}
	});
});


function template_selected(data) {
	var $tmp_option = data.text.split('__');
	return $tmp_option[0];
}

function template(data) {
	var $tmp_option = data.text.split('__');
	var $option = '<span class="comboboxItemName">' + $tmp_option[0] + '</span>';

	if ($tmp_option[1] != undefined && $tmp_option[1] != '') {
		$option += '<span class="comboboxSubType">' + $tmp_option[1] + '</span>';
	}

	return $option;
}

function showNotification(text, theme, life, pos_hor, pos_ver) {
	life = typeof life !== 'undefined' ? life : 7500;
	theme = typeof theme !== 'undefined' ? theme : 'success';
	pos_hor = typeof pos_hor !== 'undefined' ? pos_hor : 'bottom';
	pos_ver = typeof pos_ver !== 'undefined' ? pos_ver : 'right';

	n_text_olor = '#fff';
	n_background_olor = '#3b3f5c';

	if (theme == 'success') {
		n_background_olor = '#1abc9c';
	} else if (theme == 'error') {
		n_background_olor = '#e7515a';
	} else if (theme == 'warning') {
		n_background_olor = '#e2a03f';
	} else if (theme == 'info') {
		n_background_olor = '#2196f3';
	}

	Snackbar.show({
		text: text,
		duration: life,
		pos: pos_hor + '-' + pos_ver,
		actionTextColor: n_text_olor,
		backgroundColor: n_background_olor,
		actionText: 'X'
	});
}

jQuery(document).on('click', '.get-list', function (e) {

	e.preventDefault();
	e.stopPropagation();
	var submit_btn = jQuery(this);
	var btn_name = jQuery(this).html();
	var new_btn_name = 'Loading...';
	var form = jQuery(this).parents('form:first');
	var method = jQuery(form).attr('method');
	var url = jQuery(form).attr('action');

	jQuery(form).ajaxSubmit({
		type: method,
		url: url,
		dataType: 'JSON',
		success: function (data) {

			if (data.html_div != undefined && data.html_data != undefined) {
				jQuery(document).find('.' + data.html_div).html(data.html_data);
			}

			if (data.trigger_class != undefined && data.trigger_type != undefined) {
				jQuery(document).find('.' + data.trigger_class).trigger(data.trigger_type);
			}

			if (typeof data['pagination'] != 'undefined' && data['pagination'] != '') {
				jQuery('.table-pagination-div').html(data['pagination']);
			} else {
				jQuery('.table-pagination-div').html('');
			}
		},
	});
});

jQuery(document).on('click', '.custom_pagination_ajax', function (e) {
	var clicked_page = $(this).data('pagenumber');
	$('#page_input_field').val(clicked_page);
	$('#page_input_reset').val(1);
	jQuery(".get-list").trigger("click");
});

jQuery(document).on('click', '.tab-ajax', function () {

	var url = jQuery(this).attr('data-url');
	var data_redirect = jQuery(this).attr('data-redirect');

	jQuery(".tab-ajax").removeClass("text-dark active");
	jQuery(this).addClass("text-dark active");

	jQuery.ajax({
		type: 'GET',
		url: url,
		dataType: 'HTML',
		beforeSend: function () {
			jQuery('.tab-pane').html('<div><h3 class="text-center" style="margin: 50px 0;"><i class="fa fa-spin fa-refresh"></i>&nbsp;Wait for data ....</h3></div>');
			if (typeof data_redirect != 'undefined' && data_redirect != '') {
				location.replace(data_redirect)
			}
		},
		success: function (data) {
			jQuery('.tab-pane').html(data);
		},
	});

});

jQuery(document).on('click', '.sub-tab-ajax', function () {
	var url = jQuery(this).attr('data-url');
	jQuery(".sub-tab-ajax").removeClass("text-dark active");

	jQuery(this).addClass("text-dark active");

	jQuery.ajax({
		type: 'GET',
		url: url,
		dataType: 'HTML',
		beforeSend: function () {
			jQuery('.sub-tab-pane').html('<div><h3 class="text-center" style="margin: 50px 0;"><i class="fa fa-spin fa-refresh"></i>&nbsp;Wait for data ....</h3></div>');
		},
		success: function (data) {
			jQuery('.sub-tab-pane').html(data);
		},
	});
});

jQuery(document).on('click', '.job-bookmark', function (e) {
	e.preventDefault();
	var target = $(this);
	var tooltip = $(this).attr('data-bs-original-title');
	var url = $(this).attr('href');
	var icon = $('.job-bookmark-icon');

	jQuery.ajax({
		type: 'GET',
		url: url,
		dataType: 'JSON',
		success: function (data) {

			if (data.bookmark_type && data.bookmark_type != undefined) {
				if (data.bookmark_type == 'removed') {
					$(target).attr("data-bs-original-title", "Click to bookmark");

					jQuery(icon).removeClass('fas fa-spin fa-spinner').addClass('far fa-bookmark');
				} else if (data.bookmark_type == 'added') {
					$(target).attr("data-bs-original-title", "Job Bookmarked");
					jQuery(icon).removeClass('fa-spin fa-spinner').addClass('fas fa-bookmark');
				}

			}

			if (data.trigger_click && data.trigger_click != 'undefined') {
				jQuery(document).find('.' + data.trigger_click).trigger('click');
			}

			showNotification(data.msg, data.type, 2000);
		},
	});

});

$(document).on('click', '.dropdown-toggle', (event) => {
	let thisTable = event.target.closest('table');
	if (thisTable) {
		thisTable.classList.add('dropdowns-opened');
		$(thisTable).find('tr').addClass('non-dropdown');
		let closestTr = event.target.closest('tr');
		if (closestTr) {
			closestTr.classList.remove('non-dropdown');
		}
	}
});

$(document).on('hidden.bs.dropdown', '.dropdown-toggle', (event) => {
	let thisTable = event.target.closest('table');
	if (thisTable) {
		thisTable.classList.remove('dropdowns-opened');
		$(thisTable).find('tr').removeClass('non-dropdown');
	}
});

jQuery(document).on("click", ".tab-ajax", function () {
	$([document.documentElement, document.body]).animate({
		scrollTop: $("#center-element").offset().top
	}, 300);
});

function calculateLoan() {

	const principal = document.querySelector("#loan-amount").value;

	const annualInterestRate = document.querySelector("#interest-rate").value;

	const loanTermInMonths = document.querySelector("#loan-period").value;

	if (!principal || !annualInterestRate || !loanTermInMonths) {
		return null
	}

	const monthlyInterestRate = annualInterestRate / 12 / 100;

	const monthlyPayment = principal * monthlyInterestRate / (1 - Math.pow(1 + monthlyInterestRate, -loanTermInMonths));

	const totalPayment = monthlyPayment * loanTermInMonths;

	const totalInt = totalPayment - principal;

	const loanObj = {};
	loanObj['monthly_payment'] = monthlyPayment.toFixed(2);
	loanObj['total_interest'] = totalInt.toFixed(2);
	loanObj['principal'] = principal
	return loanObj;
}

// Initialize for loan
function initialize() {

	const ctx = document.getElementById('pieChart');

	pie = new Chart(ctx, {
		type: "doughnut",
		data: {
			labels: ["Principal", "Interest"],
			datasets: [{
				label: "Personal Loan Details",
				data: [1, 1],
				backgroundColor: ["rgb(54, 162, 235)", "rgb(255, 99, 132)"],
				hoverOffset: 4
			}]
		},
		options: {
			plugins: {
				title: {
					display: true,
					text: "Payment Breakup"
				}
			},
			responsive: false,
			responsiveAnimationDuration: 1,
			animation: {
				duration: 0
			}
		}
	});

	return pie;

}