(function(){
	
	Keeper.LangClass = RootClass.New({
		t : {
			'title_catalog': 'Каталог',
			'title_home': 'Дом',
			'title_search': 'Поиск',
			'Loading...': 'Загрузка...',
			'Recently viewed': 'Последние просмотры',
			'Connection problem': 'Нет связи, попробуйте позже',
		},
		_: function(s){
			var t = this.t[s];
			if(!t){
				console.error('No translation for ',s);
			}
			return t
		},
	});
})()