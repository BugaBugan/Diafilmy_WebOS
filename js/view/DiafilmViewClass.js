(function(){
	Keeper.DiafilmViewClass = Keeper.WindowClass.New({
		data: null,
//		/**
//		 * @var main window
//		 */
//		$win: null,
		/**
		 * @var {Array} _frames array of frames data [{img, mp3},...]
		 */
		_frames: null,
		/**
		 * @var {Array} pages data 
		 */
		_pages: null,
		/**
		 * @var {PageClass}
		 */
		_curpage: null,
		init: function(control, diaData ){
			this.data = diaData;
			this._pages = [];
//			this._setHotKeys();
			return this.__super('init',[control]);
		},
		show: function(){
			var $win = this._renderDia(this.data);
			$('body').append($win);
//			$('body').addClass('dia_view_mode');
			this.open();
		},
		close: function(){
			this.$win.detach();
			$('body').removeClass('dia_view_mode');
//			$(document).off('keydown', this._keydownHandler);

			this.__super('close',[]);
		},
		_renderDia: function(data){
			var that = this;
			var $main = this.$win.addClass('dia_main');//$('<div class="dia_main"/>');
			this.$diaview = $('<div class="diaview"/>')
			this.$leftpanel = $('<div class="leftpanel"/>')
			this.$rightpanel = $('<div class="rightpanel"> <div class="arrow_up arrow"></div> <div class="arrow_down arrow"></div> </div>')
			this.$rightpanel.find('.arrow_up').on('click', function(){
				that._slide(false);
			})
			this.$rightpanel.find('.arrow_down').on('click', function(){
				that._slide(true);
			})
			
			$main.append(this.$leftpanel)
			$main.append(this.$diaview)
			$main.append(this.$rightpanel)
			
			console.log('data',data);
			this._getFrames(data)
			.then(function(frames){
				that._frames = frames;
				//find initial frame
				var init_frame = 0;
				$.each(frames, function(i, f){
					if(f.img == data.img){
						init_frame = i;
						return false;
					}
				})
				
				that._makePages();
				that.showPage(init_frame);
			})
				
			
			return $main;
		},
		_makePages: function(){
			var that = this;
			this._frames.forEach(function(f){
				that._pages.push(that.PageClass.New().init(f.img, f.mp3||null))
			})
		},
		_slide: function(toDown){
			var cur = this._pages.indexOf(this._curpage);
			var next = toDown ? cur+1 : cur-1;
			this.showPage(next);
		},
		showPage: function(num){
			var p = this._pages[num];
			//end
			if(!p){
				return;
			}
			this._loadFromPage(num);
			
			if(this._curpage){
				this._curpage.getEl().detach();
			}
			this._curpage=p;
			this.$diaview.append(p.getEl());
			Keeper.getRecentMan().push(this.data.id, num);
		},
		_getFrames: function(data){
//			var that = this;
			return Keeper.getDB().loadDia(data.id)
//			.then(function(frames){
//				console.log('frames',frames)
//				that._frames = frames;
//			});
		},
		_loadFromPage: function(n){
			var pages = this._pages;
			var i = n;
			do {
				var page = pages[i];
				if(!page.isLoadInited()){
					console.log('LOAD PAGE:',i);
					page.load();
				}
				i++;
				if(i == pages.length){
					i = 0;
				}
			} while (i != n)
		},
		PageClass: RootClass.New({
			src: null,
			audsrc: null,
			state: null,
			$img: null,
			init: function(src, audio){
				var that = this;
				this.src = src;
				this.audsrc = audio;
				that.$img = $("<img/>");
				return this;
			},
			load: function(){
				var that = this;
				if(this.isLoadInited()){
					console.warn('PAGE load already initiated', this.src)
					return;
				}
				return new Promise(function(resolve, reject){
					that.state = 'loading';
					
					that.$img
					    .on('load', function() { 
					    	console.log("image loaded correctly", that.src);
					    	that.state = 'done';
				    	})
					    .on('error', function() { 
					    	console.log("error loading image");
					    	that.state = 'err'
				    	})
				    	.attr("src", that.src);
				});
			},
			isLoadInited: function(){
				return !!this.state;
			},
			isLoaded: function(){
				return this.state == 'done';
			},
			getEl: function(){
				return this.$img;
			}
		}),
		PressKeyDown: function(key){
			var that = this;
			console.log('dia got keydown',key);
			switch (key) {
				case 'ArrowDown':
					that._slide(true);
			    break;
				case 'ArrowUp':
					that._slide(false);
				break;
				case 'Escape':
				case 'LGBack':
					that.close();
				break;
			}
		},
	});
})()