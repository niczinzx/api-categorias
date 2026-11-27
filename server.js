import express from 'express'
import conexao from './db.js'

const app = express()
const PORT = 3000

app.use(express.json())

app.get('/categorias', async (req, res) => {
    const { nome_categoria } = req.query

    try {
        if (nome_categoria) {
            const sql = 'select * from tbCategoria where nome_categoria like ?'
            const [linhas] = await conexao.query(sql, [`%${nome_categoria}%`])

            if (linhas.length === 0) {
                return res.status(404).json({
                    mensagem: 'Nenhuma categoria foi encontrada.'
                })
            }

            return res.status(200).json(linhas)
        }

        const [linhas] = await conexao.query('select * from tbCategoria')
        res.status(200).json(linhas)

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao buscar categorias.'
        })
    }
})

app.get('/categorias/:codCat', async (req, res) => {
    const { codCat } = req.params

    try {
        const [linhas] = await conexao.query(
            'select * from tbCategoria where codCat = ?', [codCat]
        )

        if (linhas.length === 0) {
            return res.status(404).json({
                mensagem: 'Categoria nao encontrada.'
            })
        }

        res.status(200).json(linhas[0])

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao buscar categoria.'
        })
    }
})

app.post('/categorias', async (req, res) => {
    const { nome_categoria, descricao = null } = req.body

    try {
        const sql = 'insert into tbCategoria(nome_categoria, descricao) values(?,?)'

        const [resultado] = await conexao.query(sql, [
            nome_categoria, descricao
        ])

        res.status(201).json({
            mensagem: 'Categoria cadastrada com sucesso.',
            categoria: {
                codCat: resultado.insertId,
                nome_categoria,
                descricao
            }
        })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao cadastrar categoria.'
        })
    }
})

app.put('/categorias/:codCat', async (req, res) => {
    const { codCat } = req.params
    const { nome_categoria, descricao = null } = req.body

    try {
        const sql = 'update tbCategoria set nome_categoria=?, descricao=? where codCat=?'

        const [resultado] = await conexao.query(sql, [
            nome_categoria, descricao, codCat
        ])

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Categoria nao encontrada.'
            })
        }

        res.status(200).json({
            mensagem: 'Categoria alterada com sucesso.',
            categoria: {
                codCat: Number(codCat),
                nome_categoria,
                descricao
            }
        })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao alterar categoria.'
        })
    }
})

app.delete('/categorias/:codCat', async (req, res) => {
    const { codCat } = req.params

    try {
        const sql = 'delete from tbCategoria where codCat = ?'
        const [resultado] = await conexao.query(sql, [codCat])

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Categoria nao encontrada.'
            })
        }

        res.status(200).json({
            mensagem: 'Categoria excluida com sucesso.'
        })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao excluir categoria.'
        })
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})