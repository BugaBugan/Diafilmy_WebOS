(function(){
	Keeper.WindowClass = RootClass.New({
		_controlMan: null,
		/**
		 * @var main window
		 */
		$win: null,
		init: function(control){
			this._controlMan = control;
			this.$win = $('<div>');
			
			var that = this;

			return this;
		},
		open: function(){
//			this.$win.focus();
			this._controlMan.focusOn(this);
		},
		close: function(){
//			this.$win.blur();
			this._controlMan.unFocus(this);
		},
		getControl: function(){
			return this._controlMan;
		},
		PressKeyDown: function(key){
			console.log('key pressed', key);
			switch (key) {
			case 'ArrowDown':
				this.selMoveDown();
		    break;
			case 'ArrowUp':
				this.selMoveUp();
			break;
			case 'ArrowRight':
				this.selMoveRight();
			break;
			case 'ArrowLeft':
				this.selMoveLeft();
			break;
			case 'Enter':
				var $xcur = this.selGetSelected();
				if(!$xcur){
					return;
				}
				$xcur.trigger('click');
				break;
		}
		},
		MoveWheel: function(down){
			
		},
		selMoveUp: function(){
			var $xcur = this.selGetSelected();
			if(!$xcur){
				return;
			}
			
			var $xcurh = $xcur.closest('.x-holder');
			var $xtoh = this.selNextHolder($xcurh, false)
			if(!$xtoh){
				$xtoh = this.selGetInNextViewport($xcurh, false);
				if(!$xtoh){
					//reached end
					return;
				}
			}
			
			var indexPrev = $xcurh.find('.x-sel').index($xcur);
			var $xtohssels = $xtoh.find('.x-sel');
			var $xto = $($xtohssels[ indexPrev < $xtohssels.length ? indexPrev : $xtohssels.length-1 ]);
//			var $xto = $xtoh.find('.x-sel:first');
			this.selSelected($xto);
		},
		selMoveDown: function(){
			var $xcur = this.selGetSelected();
			if(!$xcur){
				return;
			}
			var $xcurh = $xcur.closest('.x-holder');
//			var $xtoh = $xcurh.next('.x-holder');
			var $xtoh = this.selNextHolder($xcurh, true)
			if(!$xtoh){
				$xtoh = this.selGetInNextViewport($xcurh, true);
				if(!$xtoh){
					//reached end
					return;
				}
			}
			
			var indexPrev = $xcurh.find('.x-sel').index($xcur);
			var $xtohssels = $xtoh.find('.x-sel');
			var $xto = $($xtohssels[ indexPrev < $xtohssels.length ? indexPrev : $xtohssels.length-1 ]);
//			var $xto = $xtoh.find('.x-sel:first');//TODO
			this.selSelected($xto);
		},
		selMoveRight: function(){
			var $xcur = this.selGetSelected();
			if(!$xcur){
				return;
			}
			var $xto = $xcur.next('.x-sel');
			if(!$xto.length){
				//reached end of line
				return;
			}
			this.selSelected($xto);
		},
		selMoveLeft: function(){
			var $xcur = this.selGetSelected();
			if(!$xcur){
				return;
			}
			var $xto = $xcur.prev('.x-sel');
			if(!$xto.length){
				//reached start of line
				return;
			}
			this.selSelected($xto);
		},
		selGetSelected: function(){
			var $xsel = this.$win.find('.x-sel.x-selected:visible');
			if(!$xsel.length){
				$xsel = this.$win.find('.x-sel:first');
				this.selSelected($xsel);
				return null;
			}
			return $xsel;
		},
		selHasSelected: function(){
			var $xsel = this.$win.find('.x-sel.x-selected');
			return !!$xsel.length;
		},
		selSelected: function($el){
			var $old_sel = this.$win.find('.x-selected');
			$old_sel.removeClass('x-selected');
			if($old_sel[0] && $old_sel[0].nodeName == 'INPUT'){
				$old_sel.blur();
			}
			
			$el.addClass('x-selected');
			var el = $el.get(0);
			el.scrollIntoView();
			$el.focus();
		},
		/**
		 * get next holder
		 * @param {JQuery} $xholder
		 * @param {bool} isForward
		 * @return {JQuery|null} holder or null if not found
		 */
		selNextHolder:function($xholder, isForward){
			var $xtoh = null;
			//search next in DOM
			if(isForward){
				$xtoh = $xholder.next('.x-holder');
			}else{
				$xtoh = $xholder.prev('.x-holder');
			}
			if(!$xtoh.length){
				//if not found in same block, search in viewport
				var $xcurvp = $xholder.closest('.x-viewport');
				var $xhlds = $xcurvp.find('.x-holder:visible');
				var xhld = $xhlds[$xhlds.index($xholder)+(isForward ? 1 : -1)];
				if(xhld){
					$xtoh = $(xhld);
				}
			}
			return $xtoh.length ? $xtoh : null;
		},
		selGetInNextViewport: function($xholder, isNext){
			var $xcurvp = $xholder.closest('.x-viewport');
			var $xvps = this.$win.find('.x-viewport:visible');
			var tovp = $xvps[$xvps.index($xcurvp)+(isNext ? 1 : -1)];
			if(!tovp){
				return null;
			}
			//TODO: select viewport relative sel
			var $xtoh = $(tovp).find('.x-sel:visible:first').closest('.x-holder');
			return $xtoh.length ? $xtoh : null;
		},
//		selFindNextInThisViewport: function(){
//			
//		}
	});
})()