(function(){
	console.log('in main');
	var lng;
	
	Keeper.NavViewClass = Keeper.WindowClass.New({
		$nav: null,
		$mainwindow: null,
		_$loading: null,
		_panes: null,
		/**
		 * currently opened pane
		 */
		_curPane: null,
		_paneBtns: null,
		init: function(K, control){
			this.__super('init',[control]);
			this.Keeper = K;
			lng = K.getLang();
			this._paneBtns = {};
			this._panes = {};
			this.$nav = $('<div class="navigation x-holder x-viewport"/>')
			this.$mainwindow = $('<div class="mainwindow"/>')
			var $win = this.$win.addClass('main').append(this.$nav).append(this.$mainwindow);
			
			$('body').append($win);
			this.addPane('home',K.HomeViewClass);
			this.addPane('search',K.SearchViewClass);
			this.addPane('catalog',K.CatalogViewClass);
			
			this.showLoading();
			this.open();

			var that = this;
			$('body').on('mouseover', '.x-sel', function(e){
				$('.x-sel').removeClass('x-selected');
				$(this).addClass('x-selected');
			});
			$('body').on('mouseout', '.x-sel', function(e){
				$(this).removeClass('x-selected');
			});
			return this;
		},
		addPane: function(name, viewClass){
			var that = this;
			var view = viewClass.New().init(this, name);
			this._panes[name] = view;
			var $v = view.getView();
			this.$mainwindow.append($v);
			
			//make nav button
			var $navBtn = $('<div class="nav_btn x-sel"/>').text(lng._('title_'+name)).addClass('nav_btn_'+name);
			this.$nav.append($navBtn);
			$navBtn.on('click', function(){
				that.openPane(name);
			});
			this._paneBtns[name] = $navBtn;
		},
		openPane: function(name){
			var that = this;
			
			if(this._curPane){
				this._curPane.close();
				that._paneBtns[this._curPane.name].removeClass('active');
			}
//			$.each(this._panes, function(i, p){
//				if( p.isOpen() ){
//					p.close();
//					that._paneBtns[i].removeClass('active');
//					return false;
//				}
//			});
			that._paneBtns[name].addClass('active');
			var pane = this._curPane = this._panes[name];
			pane.open();
		},
		/**
		 * show loading state
		 */
		showLoading: function(){
			this._$loading = $('<div class="loading">').text(lng._('Loading...'))
			$('body').append(this._$loading);
		},
		hideLoading: function(){
			this._$loading.hide();
		},
		showError: function(msg){
			this._$loading.text(msg)
		},
		/**
		 * Db loaded, can operate
		 */
		onLoaded: function(){
			this.hideLoading();
			this.openPane('home');
		},
		canNotLoad: function(){
			//TODO: show error, retry...
		},
		/**
		 * handle keydowns here
		 */
		PressKeyDown: function(key){
			
			if(this._curPane && !this._curPane.PressKeyDown(key)){
				if(key == 's'){
					window.scrollBy(0, 100);
				}else if (key == 'w'){
					window.scrollBy(0, -100);
				}
				
				switch (key) {
					case 'Escape':
					case 'LGBack':
						if(!this.selHasSelected()){
							if(this._curPane.name != 'home'){
								this.openPane('home')
							}else{
								webOS.platformBack();
								console.log('going to exit')
							}
						}else{
							var $sel = this.selGetSelected();
							//is pane button selected?
							var paneBtnSel = false;
							for(var b in this._paneBtns){
								if(this._paneBtns[b][0] == $sel[0]){
									paneBtnSel = b;
									break;
								}
							}
							if(paneBtnSel){
								if(this._curPane.name != 'home'){
									this.openPane('home')
								}else{
									webOS.platformBack();
									console.log('going to exit')
								}
								//exit
							}else{
								this.selSelected(this._paneBtns[this._curPane?this._curPane.name:'home']);
							}
						}
						if(this.selHasSelected()){
							this.selSelected(this._paneBtns[this._curPane?this._curPane.name:'home']);
						}
					break;
				}
				
			}
			this.__super('PressKeyDown',arguments);
		},
		MoveWheel: function(down){
			window.scrollBy(0, down?100:-100);
		}
	});
	
	Keeper.init();
})()