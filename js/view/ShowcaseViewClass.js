(function(){
	Keeper.ShowcaseViewClass = RootClass.New({
		$holder: null,
		control: null,
		inrow: 3,
		getFirstSelectable: function(){
			return this.$holder.find('.x-sel:first');
		},
		init: function($holder, control){
			this.$holder = $holder;
			this.control = control;
			return this;
		},
		render: function(found){
			var $holder = this.$holder;
			$holder.empty();
			var totalFound = found.length;
			if(!totalFound){
				//nothing to build
				return;
			}
			var that = this;
			
			var rowrendered = -1;
			var renderRows = function(rowstobuild){
				var start = rowrendered+1;
				for(var i = start; i < start+rowstobuild; i++){
					if(i > Math.ceil(totalFound/inrow)-1){
						break; //stop building if row index greater max possible index
					} 
					var $row = that._buildRow(found, inrow*i, inrow*i+inrow-1);
					$holder.append($row);
					rowrendered = i;
				}
			}
			var $scroller = $holder.parent();
			var winsize = $scroller.innerHeight();
			var inrow = this.inrow;
			
			renderRows(1);
			var rowsize = $holder.find(':first').outerHeight();
			if(!rowsize){
				//no rows is visible?
				return;
			}
			var rowsinwindow = Math.ceil(winsize / rowsize);
			var rowstobuild = rowsinwindow*2;
			renderRows(rowstobuild);
			$scroller.off('scroll');
			$scroller.on('scroll', function(e){
				console.log('showcase scroll happen');
				var scroll = $scroller.scrollTop();
				
				var shouldRender = Math.ceil( (scroll+winsize*2)/rowsize );
				if(rowrendered < shouldRender){
					renderRows(shouldRender-rowrendered);
				}
			})
		},
		_buildRow: function(list, start, end){
			var $row = $('<div/>').addClass('row x-holder');
			for(var i = start; i <= end; i++){
				if(!list[i]){
					break;
				}
				$row.append(this._buildEntry(list[i]) )
			}
			return $row;
		},
		_buildEntry: function(diaData){
			var that = this;
			var $dia = $('<div class="entry x-sel"/>');
			var $img = $('<div class="img_holder"><img src="'+diaData.img+'"></div>');
			var $title = $('<div class="title_holder"/>').text(diaData.title);
			$dia.append($img).append($title);
			
			$dia.on('click', function(){
				var dia = Keeper.DiafilmViewClass.New().init(that.control, diaData);
				dia.show();
			});
			return $dia;
		}
	});
})()