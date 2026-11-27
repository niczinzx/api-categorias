drop database dbLoja;
create database dbLoja;
use dbLoja;
create table tbCategoria(
    codCat int not null auto_increment,
    nome_categoria varchar(100) not null,
    descricao varchar(100),
    primary key(codCat)
);
show tables;
desc tbCategoria;
insert into tbCategoria(nome_categoria, descricao)
values('Eletronicos', 'Produtos eletronicos');
insert into tbCategoria(nome_categoria, descricao)
values('Roupas', 'Roupas e acessorios');
insert into tbCategoria(nome_categoria, descricao)
values('Calçados', 'Tenis e sapatos');
select *
from tbCategoria;