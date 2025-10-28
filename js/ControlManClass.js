(function(){
	
	Keeper.ControlManClass = RootClass.New({
		focusStack: null,
		init: function(){
			var that = this;
			
			that.focusStack = [];
			that._initInput();
			return this;
		},
		focusOn: function(win){
			var that = this;
			that.focusStack.push(win);
		},
		unFocus: function(win){
			var that = this;
			that.focusStack = $.grep(that.focusStack, function(e){ return e != win})
		},
		getFocus: function(){
			var that = this;
			return that.focusStack[ that.focusStack.length - 1 ]
		},
		_initInput: function(){
			var that = this;
			$(document).on('keydown', function(e){
				var win = that.getFocus();
				if(!win){
					console.log('No focused window?');
					return;
				}
				var keycode;
				if(window.event) {
			        keycode = e.keyCode;
			    } else if(e.which) {
			        keycode = e.which;
			    }
				
				console.log('keydown',e);
				var key = e.key || null;
				switch (keycode) {
					case 461:
						key = 'LGBack';
				    break;
				}
				
				win.PressKeyDown(key);

			});
			window.addEventListener("wheel", function(event) {
			    console.info('down',event.deltaY > 0);
			    var win = that.getFocus();
			    if(!win){
					console.log('No focused window?');
					return;
				}
			    win.MoveWheel(event.deltaY > 0)
			});
		}
	});
})()